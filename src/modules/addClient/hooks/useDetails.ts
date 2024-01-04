import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    EAddClientSteps,
    useAddClientContext,
    useCountryContext,
    useLoginStore,
} from 'src/providers'
import {
    ESmokingStatus,
    LabelWithValue,
    Nullable,
    TAddDetailFormSchema,
    addDetailSchema,
} from 'src/utilities'
import { taxStatusMasters } from 'src/utilities/masters'

export interface IAddClient {
    title: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    emailId: string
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
    emailBelongsTo: string
    parentCustomer: Nullable<string>
    parentRelationship: Nullable<string>
    countryOfResidence: Nullable<string>
    addedUpdatedBy: string
}

export interface IAddAgent {
    userId: string
    loggedUserID: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    panNumber: string
    aadharNumber: string
    dob: string
    gender: string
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

interface IProps {
    title: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    emailId: string
    mobileNo: string
    panNumber: string
    aadharNumber: string
    dob: string
    gender: string
    countryCode: string
    smokingStatus: boolean
    assignedTo: string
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

interface IAgentAddressesProps {
    userId: string
    isCommunicationAddSame: boolean
    userAddresses: {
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
interface IBankAccount {
    customerId: string
    bankDetails: {
        accHolderName: string
        bankAccountNo: string
        ifscCode: string
        isPrimary: boolean
        micrCode: string
        branchCode: string
        bankName: string
        accType: string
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
    const navigate = useNavigate()

    const {
        setActiveStep,
        clientData,
        updateErrorMessage,
        isSkippingKyc,
        setIsAddClientOpen,
        setClientData,
        userType,
    } = useAddClientContext()
    const [searchParam, setSearchParam] = useSearchParams()
    const clientDetailsForm = useForm<TAddDetailFormSchema>({
        resolver: yupResolver(addDetailSchema),
        defaultValues: {
            occupation: clientData?.occupation ?? '',
            mobileNo: clientData?.mobileNo?.toString() ?? '',
            phoneNoBelongsTo: clientData?.phoneNoBelongsTo ?? '',
            emailId: clientData?.emailId ?? '',
            emailBelongsTo: clientData?.emailBelongsTo ?? '',
            taxStatus: clientData?.taxStatus ?? taxStatusMasters[0].value, // Individual Status by default
            smokingStatus:
                clientData?.smokingStatus === true
                    ? ESmokingStatus.smoker
                    : ESmokingStatus.nonSmoker ?? '',
        },
    })
    const { watch } = clientDetailsForm

    const addAddresses = useMutation(
        ['postAddress'],
        (values: IAddressesProps) =>
            authAxios.post(getApiUrl('postAddress'), values),
        {
            onSuccess: (res) => {
                setActiveStep(EAddClientSteps.addDoc, {
                    id: res.data.response.customerId,
                })
            },
            onError: (error: AxiosError) => updateErrorMessage(error?.message),
        }
    )

    const addUserAddresses = useMutation(
        ['saveUserAddress'],
        (values: IAgentAddressesProps) =>
            authAxios.post(getApiUrl('saveUserAddress'), values),
        {
            onSuccess: (res) => {
                setActiveStep(EAddClientSteps.addDoc, {
                    id: res.data.response.customerId,
                })
            },
            onError: (error: AxiosError) => updateErrorMessage(error?.message),
        }
    )

    const updateAgent = useMutation(
        ['updateAgent'],
        (values: IAddAgent) => authAxios.post(getApiUrl('updateAgent'), values),
        {
            onSuccess: (res) => {
                const { response } = res.data
                // addUserAddresses
                if (clientData) {
                    addUserAddresses.mutate({
                        userId: searchParam.get('userId') ?? '',
                        isCommunicationAddSame:
                            clientData?.permanentCommonAddressSame ?? true,
                        userAddresses:
                            clientData?.userAddresses?.map((address) => {
                                const { userAddressId, ...rest } = address
                                return {
                                    ...rest,
                                    addressLine3: '',
                                    addressLine4: '',
                                    addressLine5: '',
                                }
                            }) ?? [],
                    })
                }
            },
            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
            },
        }
    )

    const addCustomer = useMutation(
        ['addCustomer'],
        (values: IAddClient) =>
            authAxios.post(getApiUrl('addCustomer'), values),
        {
            onSuccess: (res) => {
                const { response } = res.data
                const customerId = response.customerId ?? ''
                if (clientData) {
                    addAddresses.mutate({
                        customerId,
                        isCommunicationAddSame:
                            clientData?.permanentCommonAddressSame ?? true,
                        customerAddresses:
                            clientData?.customerAddresses?.map((address) => {
                                const { customerAddressId, ...rest } = address
                                return {
                                    ...rest,
                                    addressLine3: '',
                                    addressLine4: '',
                                    addressLine5: '',
                                }
                            }) ?? [],
                    })
                }
            },
            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
            },
        }
    )
    const { userLoggedInData } = useLoginStore()
    const onUserDetailsSubmit = clientDetailsForm.handleSubmit((values) => {
        if (!clientData) return
        const nameArray = [
            clientData?.firstName,
            clientData?.middleName,
            clientData?.lastName,
        ]
        const friendlyNameArray = nameArray.filter((name) => !!name)
        const fullName = friendlyNameArray.join(' ')
        if (userType === 'agent') {
            updateAgent.mutate({
                userId: searchParam.get('userId') ?? '',
                loggedUserID: searchParam.get('userId') ?? '',
                firstName: clientData?.firstName ?? '',
                lastName: clientData?.lastName ?? '',
                middleName: clientData?.middleName ?? '',
                fullName,
                panNumber: clientData?.panNumber ?? '',
                aadharNumber: clientData?.aadharNumber ?? '',
                dob: format(
                    new Date(clientData?.dob),
                    "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"
                ),
                gender: clientData?.gender ?? '',
            })
        } else {
            addCustomer.mutate({
                title: clientData?.title ?? '',
                firstName: clientData?.firstName ?? '',
                lastName: clientData?.lastName ?? '',
                middleName: clientData?.middleName ?? '',
                fullName,
                emailId: values?.emailId ?? '',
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
                emailBelongsTo: values?.emailBelongsTo,
                occupation: values?.occupation,
                taxStatus: values?.taxStatus,
                parentCustomer: null,
                parentRelationship: null,
                countryOfResidence: null,
                addedUpdatedBy: `${userLoggedInData?.userid}`,
            })
        }
    })

    const onSaveAndExit = () => {
        setClientData((prev) => {
            if (!prev) return null
            return {
                ...prev,
                occupation: watch('occupation'),
                taxStatus: watch('taxStatus'),
                mobileNo: Number(watch('mobileNo')),
                phoneNoBelongsTo: watch('phoneNoBelongsTo'),
                emailId: watch('emailId') ?? '',
                emailBelongsTo: watch('emailBelongsTo'),
                smokingStatus: watch('smokingStatus') === ESmokingStatus.smoker,
                fullName: prev.fullName,
                title: prev.title,
                aadharNumber: prev.aadharNumber,
                panNumber: prev.panNumber,
            }
        })
        setIsAddClientOpen(false)
    }

    return { clientDetailsForm, onUserDetailsSubmit, onSaveAndExit }
}
