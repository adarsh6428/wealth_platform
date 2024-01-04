import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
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
    custId: string
    custFnaScore: number
    custFnaPercentComp: number
    addedUpdatedBy: string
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
    const clientDetailsForm = useForm<TAddDetailFormSchema>({
        resolver: yupResolver(addDetailSchema),
        defaultValues: {
            occupation: '',
            mobileNo: '',
            phoneNoBelongsTo: '',
            emailId: '',
            emailBelongsTo: '',
            taxStatus: taxStatusMasters[0].value, // Individual Status by default
        },
    })
    const { dialCode } = useCountryContext()
    const { setActiveStep, clientData, updateErrorMessage } =
        useAddClientContext()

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
                        customerAddresses: clientData.customerAddresses.map(
                            (address) => {
                                const { customerAddressId, ...rest } = address
                                return {
                                    ...rest,
                                    addressLine3: '',
                                    addressLine4: '',
                                    addressLine5: '',
                                }
                            }
                        ),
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
        addCustomer.mutate({
            title: clientData?.title ?? '',
            firstName: clientData?.firstName ?? '',
            lastName: clientData?.lastName ?? '',
            middleName: clientData?.middleName ?? '',
            fullName,
            emailId: values?.emailId,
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
            custId: '',
            custFnaScore: 0,
            custFnaPercentComp: 0,
            addedUpdatedBy: `${userLoggedInData?.userid}`,
        })
    })

    return { clientDetailsForm, onUserDetailsSubmit }
}
