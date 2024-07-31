import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { format } from 'date-fns'
import { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from 'react-query'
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
    IPersonalDetailSchema,
    kycSummaryResolver,
} from 'src/utilities'
import { TaxStatusMastersToUse } from 'src/utilities/masters'
import {
    IAddClient,
    IAddressesProps,
    confirmationDialogConfig,
    useCustomerStore,
} from '.'
import { ReverseGenderMap } from '../constant'

interface IUpdateCustomerAddressData {
    CustomerId: string
    CustomerAddressId: string
    addressType: string
    addressLine1: string
    addressLine2: string
    addressLine3: string
    addressLine4: string
    addressLine5: string
    cityName: string
    stateName: string
    status: boolean
    countryName: string
    pinCode: string
    isCommunicationAddSame: boolean
    UpdatedBy?: string
}

export const useKycSummaryDetails = () => {
    const { confirmBeforeAction } = useGlobalContext()
    const {
        clientData,
        setClientData,
        isSkippingKyc,
        setActiveStep,
        setForwardAction,
        getCustomer,
    } = useAddClientContext()
    const { dialCode } = useCountryContext()
    const [searchParam, setSearchParam] = useSearchParams()

    const PersonalDetailFormSchema = kycSummaryResolver(isSkippingKyc)
    const queryClient = useQueryClient()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { customerId, setCustomerId } = useCustomerStore()
    const custId = customerId ?? undefined

    const getFormDefaultValues = useCallback(() => {
        const nameArray = [
            clientData?.firstName,
            clientData?.middleName,
            clientData?.lastName,
        ]
        const friendlyNameArray = nameArray.filter((name) => !!name)

        const clientPermanentAddress = clientData?.customerAddresses?.find(
            (address) =>
                address.addressType === 'Permanent' ||
                address.addressType === null
        )

        const clientCommunicationAddress = clientData?.customerAddresses?.find(
            (address) =>
                clientData?.isCommunicationAddSame
                    ? address.addressType === 'Permanent'
                    : address.addressType === 'Communication'
        )

        const formDefaultValues: IPersonalDetailSchema = {
            smokingStatus:
                clientData?.smokingStatus === true
                    ? ESmokingStatus.smoker
                    : ESmokingStatus.nonSmoker ?? '',
            pan: clientData?.panNumber ?? '',
            aadhaar: clientData?.aadharNumber ?? '',
            dateOfBirth: clientData?.dob as Date,
            fullName: friendlyNameArray.join(' ') ?? '',
            gender: customerId
                ? (clientData?.gender as string)
                : ReverseGenderMap[
                      (clientData?.gender as keyof typeof ReverseGenderMap) ??
                          'm'
                  ] ?? 'm',
            mobileNo: clientData?.mobileNo?.toString() ?? '',
            phoneNoBelongsTo: clientData?.phoneNoBelongsTo ?? '',
            emailId: clientData?.emailId ?? '',
            emailBelongsTo: clientData?.emailBelongsTo ?? '',
            occupation: clientData?.occupation ?? '',
            taxStatus: clientData?.taxStatus ?? TaxStatusMastersToUse[0].value,
            isCommunicationAddSame: clientData?.isCommunicationAddSame ?? false,
            addresses: [
                {
                    line1: clientPermanentAddress?.addressLine1 ?? '',
                    line2: clientPermanentAddress?.addressLine2 ?? '',
                    line3: clientPermanentAddress?.addressLine3 ?? '',
                    state: clientPermanentAddress?.stateName ?? '',
                    city: clientPermanentAddress?.cityName ?? '',
                    pinCode: clientPermanentAddress?.pinCode ?? '',
                    countryName: clientPermanentAddress?.countryName ?? '',
                    customerAddressId: (
                        clientPermanentAddress?.customerAddressId ?? ''
                    )?.toString(),
                },
                {
                    line1: clientCommunicationAddress?.addressLine1 ?? '',
                    line2: clientCommunicationAddress?.addressLine2 ?? '',
                    line3: clientCommunicationAddress?.addressLine3 ?? '',
                    state: clientCommunicationAddress?.stateName ?? '',
                    city: clientCommunicationAddress?.cityName ?? '',
                    pinCode: clientCommunicationAddress?.pinCode ?? '',
                    countryName: clientCommunicationAddress?.countryName ?? '',
                    customerAddressId: (
                        clientCommunicationAddress?.customerAddressId ?? ''
                    )?.toString(),
                },
            ],
        }
        return formDefaultValues
    }, [clientData, customerId])

    const kycSummaryForm = useForm({
        mode: 'all',
        resolver: yupResolver(PersonalDetailFormSchema),
        defaultValues: getFormDefaultValues(),
    })

    useEffect(() => {
        if (!clientData) return
        kycSummaryForm.reset(getFormDefaultValues())
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [getCustomer?.isSuccess, getFormDefaultValues])

    const updateAddresses = useMutation(
        ['updateAddresses'],
        (data: IUpdateCustomerAddressData) =>
            authAxios.put(getApiUrl('updateAddress'), data)
    )

    const addAddresses = useMutation(
        ['postAddress'],
        (values: IAddressesProps) =>
            authAxios.post(getApiUrl('postAddress'), values)
    )

    const addCustomer = useMutation(
        ['addCustomer'],
        (values: IAddClient) =>
            authAxios.post(getApiUrl('addCustomer'), values),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setClientData((prev) => ({
                    ...(prev ?? {}),
                    ...resData,
                }))
            },
            onError: () => {
                setActiveStep(EAddClientSteps.personalDetails)
            },
        }
    )

    const checkAadhaarPanMatch = useMutation(
        ['checkAadhaarPanMatch'],
        (data: { pan: string; aadhaar: string }) =>
            authAxios.get(getApiUrl('checkAadhaarPanMatch', data))
    )

    const onSummaryDetailsSubmit = useCallback(
        () =>
            kycSummaryForm.handleSubmit(async (values) => {
                if (clientData?.Customertype === 'Prospect') {
                    try {
                        await checkAadhaarPanMatch.mutateAsync({
                            pan: values.pan,
                            aadhaar: values.aadhaar?.toString(),
                        })
                    } catch (error) {
                        if (
                            (error as AxiosError<{ statusCode: number }>)
                                ?.response?.data?.statusCode === 400
                        ) {
                            confirmBeforeAction(() => {}, {
                                title: 'Cannot proceed further as PAN & Aadhaar Card details are not matching!',
                                confirmText: 'Change Details',
                                icon: confirmationDialogConfig.icon,
                                typographyProps: {
                                    title: {
                                        textAlign: 'center',
                                        variant: 'h5',
                                    },
                                },
                                buttonProps: {
                                    cancel: {
                                        sx: {
                                            display: 'none',
                                        },
                                    },
                                    confirmation: {
                                        sx: {
                                            bgcolor: 'common.redWarning',
                                        },
                                    },
                                },
                            })
                        }
                        return
                    }
                }
                const nameParts = values?.fullName?.split(' ') ?? []
                const fullName = nameParts.join(' ')
                const firstName = nameParts[0]
                const middleName =
                    nameParts.length > 2 ? nameParts.slice(1, -1).join(' ') : ''
                const lastName =
                    nameParts.length > 1 ? nameParts[nameParts.length - 1] : ''

                if (customerId) {
                    const updateAddressApi = values.addresses?.map(
                        (address, index) =>
                            updateAddresses.mutateAsync({
                                CustomerId: customerId ?? '',
                                CustomerAddressId:
                                    clientData?.customerAddresses?.[
                                        index
                                    ]?.customerAddressId?.toString() ?? '',
                                addressLine1: address.line1,
                                addressLine2: address.line2 ?? '',
                                addressLine3: address.line3 ?? '',
                                addressLine4: '',
                                addressLine5: '',
                                cityName: address.city,
                                stateName: address.state,
                                pinCode: address.pinCode,
                                countryName: address.countryName,
                                addressType:
                                    index === 0 ? 'Permanent' : 'Communication',
                                status: true,
                                isCommunicationAddSame:
                                    values?.isCommunicationAddSame,
                                UpdatedBy: userLoggedInData?.userid ?? '',
                            })
                    )
                    await Promise.all([updateAddressApi])

                    setActiveStep(EAddClientSteps.addDoc)
                    return
                }
                // if (!!clientData && values.addresses) {
                addCustomer.mutate(
                    {
                        aadharNumber: values.aadhaar,
                        // address: values.addresses,
                        dob: format(
                            new Date(values?.dateOfBirth),
                            "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"
                        ),
                        emailId: values?.emailId ?? null,
                        mobileNo: values?.mobileNo,
                        panNumber: values?.pan ?? '',
                        occupation: values?.occupation,
                        taxStatus: values?.taxStatus,
                        parentCustomer: null,
                        parentRelationship: null,
                        addedUpdatedBy: `${userLoggedInData?.userid}`,
                        countryOfResidence: null,
                        gender: values?.gender ?? '',
                        countryCode: dialCode ?? '',
                        smokingStatus: values?.smokingStatus === 'smoker',
                        assignedTo: '',
                        phoneNoBelongsTo: values?.phoneNoBelongsTo,
                        emailBelongsTo: values?.emailBelongsTo ?? null,
                        title: '',
                        customerId: custId,
                        firstName,
                        lastName,
                        middleName,
                        fullName,
                        isCommunicationAddSame: values?.isCommunicationAddSame,
                    },
                    {
                        onSuccess: (res) => {
                            const resData = res.data.response
                            const { customerId } = resData

                            if (resData?.isAlreadyExits) {
                                setCustomerId(customerId)
                                searchParam.set(
                                    'existing',
                                    resData?.CustomerType?.toUpperCase() ===
                                        'PROSPECT'
                                        ? 'PROSPECT'
                                        : 'CUSTOMER'
                                )
                                setSearchParam(searchParam)
                                return
                            }

                            if (!custId) {
                                addAddresses.mutate(
                                    {
                                        customerId,
                                        isCommunicationAddSame:
                                            values?.isCommunicationAddSame,
                                        customerAddresses:
                                            values?.addresses?.map(
                                                (address, index) => ({
                                                    addressLine1:
                                                        address.line1 ?? '',
                                                    addressLine2:
                                                        address.line2 ?? '',
                                                    addressLine3:
                                                        address.line3 ?? '',
                                                    addressLine4: '',
                                                    addressLine5: '',
                                                    cityName:
                                                        address.city ?? '',
                                                    stateName:
                                                        address.state ?? '',
                                                    pinCode:
                                                        address.pinCode ?? '',
                                                    countryName:
                                                        address.countryName ??
                                                        '',
                                                    addressType:
                                                        index === 0
                                                            ? 'Permanent'
                                                            : 'Communication',
                                                    status: true,
                                                })
                                            ),
                                    },
                                    {
                                        onSuccess: () => {
                                            setCustomerId(customerId)
                                            setActiveStep(
                                                EAddClientSteps.addDoc
                                            )
                                            // queryClient.refetchQueries(
                                            //     'getCustomerDetails'
                                            // )
                                        },
                                    }
                                )
                            } else {
                                queryClient.refetchQueries('getCustomerDetails')
                            }
                        },
                    }
                )
                // }
            })(),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [
            clientData,
            customerId,
            kycSummaryForm,
            setActiveStep,
            updateAddresses.mutate,
        ]
    )
    useEffect(() => {
        setForwardAction({
            callback: onSummaryDetailsSubmit,
        })

        return () => {
            setForwardAction({
                callback: () => {},
            })
        }
    }, [onSummaryDetailsSubmit, setForwardAction])
    return {
        kycSummaryForm,
        onSummaryDetailsSubmit,
        isApiLoading:
            updateAddresses.isLoading ||
            addAddresses.isLoading ||
            addCustomer.isLoading,
    }
}
