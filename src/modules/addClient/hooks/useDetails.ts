import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { format } from 'date-fns'
import { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    EAddClientSteps,
    useAddClientContext,
    useCountryContext,
    useGlobalContext,
    useLoginStore,
} from 'src/providers'
import {
    ESmokingStatus,
    LabelWithValue,
    Nullable,
    TAddDetailFormSchema,
    addDetailSchema,
} from 'src/utilities'
import { TaxStatusMastersToUse } from 'src/utilities/masters'
import { useCustomerStore } from '.'

export interface IAddClient {
    title: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    emailId: Nullable<string>
    mobileNo: string
    panNumber: string
    aadharNumber: string
    dob: string
    gender: string
    countryCode: string
    smokingStatus: boolean
    assignedTo: string
    occupation: string
    taxStatus: string
    phoneNoBelongsTo: string
    emailBelongsTo: Nullable<string>
    parentCustomer: Nullable<string>
    parentRelationship: Nullable<string>
    countryOfResidence: Nullable<string>
    customerId?: string
    addedUpdatedBy?: string
}

interface IAddressesProps {
    customerId: string
    isCommunicationAddSame: boolean
    customerAddresses: {
        addressType?: string
        addressLine1?: string
        addressLine2?: string
        addressLine3?: string
        addressLine4?: string
        addressLine5?: string
        cityName?: string
        stateName?: string
        pinCode?: string
        status?: boolean
        countryName?: string
    }[]
}

interface IAddressesProps {
    customerId: string
    isCommunicationAddSame: boolean
    customerAddresses: {
        addressType?: string
        addressLine1?: string
        addressLine2?: string
        addressLine3?: string
        addressLine4?: string
        addressLine5?: string
        cityName?: string
        stateName?: string
        pinCode?: string
        status?: boolean
        countryName?: string
    }[]
}

export const SmokingStatusOption: Array<LabelWithValue<ESmokingStatus>> = [
    {
        label: 'Non-smoker',
        value: ESmokingStatus.nonSmoker,
    },
    {
        label: 'Smoker',
        value: ESmokingStatus.smoker,
    },
]

export const useDetails = () => {
    const { dialCode } = useCountryContext()

    const {
        setActiveStep,
        clientData,
        updateErrorMessage,
        setIsAddClientOpen,
        setClientData,
        setForwardAction,
    } = useAddClientContext()
    const { confirmBeforeAction } = useGlobalContext()
    const { userLoggedInData } = useLoginStore()

    const clientDetailsForm = useForm<TAddDetailFormSchema>({
        resolver: yupResolver(addDetailSchema),
        defaultValues: {
            occupation: clientData?.occupation ?? '',
            mobileNo: clientData?.mobileNo?.toString() ?? '',
            phoneNoBelongsTo: clientData?.phoneNoBelongsTo ?? '',
            emailId: clientData?.emailId ?? '',
            emailBelongsTo: clientData?.emailBelongsTo ?? '',
            taxStatus: clientData?.taxStatus ?? TaxStatusMastersToUse[0].value, // Individual Status by default
            smokingStatus:
                clientData?.smokingStatus === true
                    ? ESmokingStatus.smoker
                    : ESmokingStatus.nonSmoker ?? '',
        },
    })
    const [searchParams, setSearchParams] = useSearchParams()
    const { customerId, setCustomerId } = useCustomerStore()
    const custId = customerId ?? undefined

    const addAddresses = useMutation(
        ['postAddress'],
        ({
            values,
            action,
        }: {
            values: IAddressesProps
            action: 'next' | 'exit'
        }) => authAxios.post(getApiUrl('postAddress'), values),
        {
            onSuccess: (res, payload) => {
                if (payload.action === 'next') {
                    setActiveStep(EAddClientSteps.addDoc)
                    setCustomerId(res.data.response.customerId)
                    return
                }
                const params = new URLSearchParams(searchParams)
                params.set('id', res.data.response.customerId)
                setSearchParams(params)
                setIsAddClientOpen(false)
            },
            onError: (error: AxiosError) => updateErrorMessage(error?.message),
        }
    )

    const addCustomer = useMutation(
        ['addCustomer'],
        ({ values, action }: { values: IAddClient; action: 'next' | 'exit' }) =>
            authAxios.post(getApiUrl('addCustomer'), values),
        {
            onSuccess: (res, payload) => {
                const { response } = res.data
                const customerId = response.customerId ?? ''
                if (clientData && !custId) {
                    addAddresses.mutate({
                        values: {
                            customerId,
                            isCommunicationAddSame:
                                clientData?.isCommunicationAddSame ?? true,
                            customerAddresses:
                                clientData?.customerAddresses?.map(
                                    (address) => {
                                        const { customerAddressId, ...rest } =
                                            address
                                        return {
                                            ...rest,
                                            addressLine3: '',
                                            addressLine4: '',
                                            addressLine5: '',
                                        }
                                    }
                                ) ?? [],
                        },
                        action: payload.action,
                    })
                }
                if (custId) {
                    if (payload.action === 'exit') {
                        return setIsAddClientOpen(false)
                    }
                    setActiveStep(EAddClientSteps.addDoc)
                }
                setClientData(response)
            },
            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
            },
        }
    )

    const onUserDetailsSubmit = useCallback(
        (action: 'exit' | 'next') =>
            clientDetailsForm.handleSubmit((values) => {
                if (!clientData) return
                if (addCustomer.isLoading || addAddresses.isLoading) return

                const nameArray = [
                    clientData?.firstName,
                    clientData?.middleName,
                    clientData?.lastName,
                ]
                const friendlyNameArray = nameArray.filter((name) => !!name)
                const fullName = friendlyNameArray.join(' ')

                addCustomer.mutate({
                    values: {
                        customerId: custId,
                        title: clientData?.title ?? '',
                        firstName: clientData?.firstName ?? '',
                        lastName: clientData?.lastName ?? '',
                        middleName: clientData?.middleName ?? '',
                        fullName,
                        emailId: values?.emailId ?? null,
                        mobileNo: values?.mobileNo,
                        panNumber: clientData?.panNumber ?? '',
                        aadharNumber: clientData?.aadharNumber ?? '',
                        dob: format(
                            new Date(clientData?.dob),
                            "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"
                        ),
                        gender: clientData?.gender ?? '',
                        countryCode: dialCode ?? '',
                        smokingStatus: values?.smokingStatus === 'smoker',
                        assignedTo: '',
                        phoneNoBelongsTo: values?.phoneNoBelongsTo,
                        emailBelongsTo: values?.emailBelongsTo ?? null,
                        occupation: values?.occupation,
                        taxStatus: values?.taxStatus,
                        parentCustomer: null,
                        parentRelationship: null,
                        countryOfResidence: null,
                        addedUpdatedBy: `${userLoggedInData?.userid}`,
                    },
                    action,
                })
            })(),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [addCustomer.mutate, clientData, clientDetailsForm, custId, dialCode]
    )

    const onSaveAndExit = async () => {
        const isValid = await clientDetailsForm.trigger()
        if (!isValid) {
            return confirmBeforeAction(
                () => {
                    setIsAddClientOpen(false)
                },
                {
                    title: 'Save and Exit?',
                    description:
                        'You have not filled valid details. Your details will not be saved if details are invalid?',
                    confirmText: 'Save and Exit',
                    cancelText: 'Cancel',
                    buttonProps: {
                        confirmation: {
                            variant: 'contained',
                            color: 'error',
                        },
                        cancel: {
                            variant: 'outlined',
                        },
                    },
                    typographyProps: {
                        title: {
                            variant: 'h4',
                        },
                        description: {
                            variant: 'body1',
                        },
                    },
                }
            )
        }
        onUserDetailsSubmit('exit')
    }
    useEffect(() => {
        setForwardAction({
            callback: (action?: 'exit' | 'next') => onUserDetailsSubmit('next'),
        })

        return () => {
            setForwardAction({
                callback: () => {},
            })
        }
    }, [onUserDetailsSubmit, setForwardAction])

    return {
        clientDetailsForm,
        onUserDetailsSubmit,
        onSaveAndExit,
        isApiLoading: addCustomer.isLoading || addAddresses.isLoading,
    }
}
