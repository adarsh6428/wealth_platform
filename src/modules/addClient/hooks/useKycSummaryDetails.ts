import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError } from 'axios'
import { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import { kycSummaryResolver, yup } from 'src/utilities'
import { useCustomerStore } from '.'
import { ReverseGenderMap, maxDOB } from '../constant'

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
    dob: Date
    gender: string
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

export const useKycSummaryDetails = () => {
    const {
        clientData,
        isSkippingKyc,
        setClientData,
        setActiveStep,
        setForwardAction,
        forwardAction,
        updateErrorMessage,
        userType,
    } = useAddClientContext()

    const { PersonalDetailFormSchema } = kycSummaryResolver(isSkippingKyc)
    const { userId } = useParams()
    const { customerId } = useCustomerStore()
    const [searchParams] = useSearchParams()
    const nameArray = [
        clientData?.firstName,
        clientData?.middleName,
        clientData?.lastName,
    ]
    const friendlyNameArray = nameArray.filter((name) => !!name)
    const fullName = friendlyNameArray.join(' ')

    const clientPermanentAddress =
        userType === 'agent'
            ? clientData?.userAddresses?.find(
                  (address) =>
                      address.addressType === 'Permanent' ||
                      address.addressType === null
              )
            : clientData?.customerAddresses?.find(
                  (address) =>
                      address.addressType === 'Permanent' ||
                      address.addressType === null
              )

    const clientCommunicationAddress =
        userType === 'agent'
            ? clientData?.userAddresses?.find((address) =>
                  clientData?.isCommunicationAddSame
                      ? address.addressType === 'Permanent'
                      : address.addressType === 'Communication'
              )
            : clientData?.customerAddresses?.find((address) =>
                  clientData?.isCommunicationAddSame
                      ? address.addressType === 'Permanent'
                      : address.addressType === 'Communication'
              )

    const kycSummaryForm = useForm({
        resolver: yupResolver(PersonalDetailFormSchema),
        defaultValues: {
            title: clientData?.title ?? '',
            aadhaarNo: clientData?.aadharNumber,
            dateOfBirth: clientData?.dob ?? maxDOB,
            fullName: fullName ?? '',
            panNo: clientData?.panNumber ?? '',
            gender:
                ReverseGenderMap[
                    (clientData?.gender as keyof typeof ReverseGenderMap) ?? 'm'
                ] ?? 'm',
            isCommunicationAddSame: clientData?.isCommunicationAddSame,
            addresses: [
                {
                    line1: clientPermanentAddress?.addressLine1,
                    line2: clientPermanentAddress?.addressLine2,
                    state: clientPermanentAddress?.stateName ?? '',
                    city: clientPermanentAddress?.cityName,
                    pinCode: clientPermanentAddress?.pinCode,
                    countryName: clientPermanentAddress?.countryName ?? '',
                    customerAddressId:
                        clientPermanentAddress?.customerAddressId?.toString(),
                },
                {
                    line1: clientCommunicationAddress?.addressLine1,
                    line2: clientCommunicationAddress?.addressLine2,
                    state: clientCommunicationAddress?.stateName ?? '',
                    city: clientCommunicationAddress?.cityName,
                    pinCode: clientCommunicationAddress?.pinCode,
                    countryName: clientCommunicationAddress?.countryName ?? '',
                    customerAddressId:
                        clientCommunicationAddress?.customerAddressId?.toString(),
                },
            ],
        },
    })
    const updateAddresses = useMutation(
        ['updateAddresses'],
        (data: IUpdateCustomerAddressData) =>
            authAxios.put(getApiUrl('updateAddress'), data)
    )

    const addAgentAddress = useMutation(
        ['saveUserAddress'],
        (values: IAgentAddressesProps) =>
            authAxios.post(getApiUrl('saveUserAddress'), values),
        {
            onSuccess: (res) => {
                setActiveStep(EAddClientSteps.addDoc)
            },
            onError: (error: AxiosError) => updateErrorMessage(error?.message),
        }
    )

    const updateAgent = useMutation(
        ['updateAgent'],
        (values: IAddAgent) => authAxios.post(getApiUrl('updateAgent'), values),
        {
            onError: (error: AxiosError) => {
                updateErrorMessage(error?.message)
            },
        }
    )
    type TPersonalDetailFormSchema = yup.InferType<
        typeof PersonalDetailFormSchema
    >
    const agentSubmitHandler = (values: TPersonalDetailFormSchema) => {
        const nameParts = values?.fullName?.split(' ') ?? []
        const firstName = nameParts[0]
        const middleName =
            nameParts.length > 2 ? nameParts.slice(1, -1).join(' ') : ''
        const lastName =
            nameParts.length > 1 ? nameParts[nameParts.length - 1] : ''

        if (!!clientData && values.addresses) {
            setClientData({
                ...clientData,
                fullName: values.fullName ?? '',
                title: values.title ?? '',
                isCommunicationAddSame: values?.isCommunicationAddSame ?? '',
                dob: values?.dateOfBirth,
                gender: values?.gender,
                panNumber: values?.panNo ?? '',
                aadharNumber: values?.aadhaarNo ?? '',
                firstName,
                middleName,
                lastName,
                userAddresses: [
                    {
                        ...clientData?.userAddresses?.[0],
                        addressType: 'Permanent',
                        addressLine1: values?.addresses[0]?.line1 ?? '',
                        addressLine2: values?.addresses[0]?.line2 ?? '',
                        cityName: values?.addresses[0]?.city ?? '',
                        stateName: values?.addresses[0]?.state ?? '',
                        pinCode: values?.addresses[0]?.pinCode,
                        countryName: values?.addresses[0]?.countryName ?? '',
                    },
                    {
                        ...clientData?.userAddresses?.[1],
                        addressType: 'Communication',
                        addressLine1: values?.addresses[1]?.line1 ?? '',
                        addressLine2: values?.addresses[1]?.line2 ?? '',
                        cityName: values?.addresses[1]?.city ?? '',
                        stateName: values?.addresses[1]?.state ?? '',
                        pinCode: values?.addresses[1]?.pinCode,
                        countryName: values?.addresses[1]?.countryName ?? '',
                    },
                ],
            })
        }
        updateAgent.mutate({
            userId: userId ?? '',
            loggedUserID: userId ?? '',
            firstName,
            middleName,
            lastName,
            fullName,
            panNumber: values?.panNo ?? '',
            aadharNumber: values?.aadhaarNo ?? '',
            dob: values?.dateOfBirth ?? '',
            gender: values?.gender ?? '',
        })
        const userAddress = [
            {
                ...clientData?.userAddresses?.[0],
                addressType: 'Permanent',
                addressLine1: values?.addresses?.[0]?.line1 ?? '',
                addressLine2: values?.addresses?.[0]?.line2 ?? '',
                addressLine3: '',
                addressLine4: '',
                addressLine5: '',
                cityName: values?.addresses?.[0]?.city ?? '',
                stateName: values?.addresses?.[0]?.state ?? '',
                pinCode: values?.addresses?.[0]?.pinCode,
                countryName: values?.addresses?.[0]?.countryName ?? '',
            },
            {
                ...clientData?.userAddresses?.[1],
                addressType: 'Communication',
                addressLine1: values?.addresses?.[1]?.line1 ?? '',
                addressLine2: values?.addresses?.[1]?.line2 ?? '',
                addressLine3: '',
                addressLine4: '',
                addressLine5: '',
                cityName: values?.addresses?.[1]?.city ?? '',
                stateName: values?.addresses?.[1]?.state ?? '',
                pinCode: values?.addresses?.[1]?.pinCode,
                countryName: values?.addresses?.[1]?.countryName ?? '',
            },
        ]
        addAgentAddress.mutate({
            userId: userId ?? '',
            isCommunicationAddSame: values?.isCommunicationAddSame ?? true,
            userAddresses: userAddress ?? [],
        })
        setActiveStep(EAddClientSteps.addDoc)
    }

    const onSummaryDetailsSubmit = useCallback(
        () =>
            kycSummaryForm.handleSubmit(async (values) => {
                if (userType === 'agent') return agentSubmitHandler(values)

                const nameParts = values?.fullName?.split(' ') ?? []
                if (!customerId) setActiveStep(EAddClientSteps.addDetail)
                if (customerId) {
                    if (updateAddresses.isLoading) return
                    const updateAddressApi = values.addresses?.map(
                        (address, index) =>
                            updateAddresses.mutateAsync({
                                CustomerId: customerId ?? '',
                                CustomerAddressId:
                                    clientData?.customerAddresses?.[
                                        index
                                    ]?.customerAddressId?.toString() ?? '',
                                addressLine1: address.line1,
                                addressLine2: address.line2,
                                addressLine3: '',
                                addressLine4: '',
                                addressLine5: '',
                                cityName: address.city,
                                stateName: address.state,
                                pinCode: address.pinCode,
                                countryName: address.countryName,
                                addressType:
                                    index === 0 ? 'Permanent' : 'Communication',
                                status: true,
                            })
                    )
                    await Promise.all([updateAddressApi])
                    setActiveStep(EAddClientSteps.addDetail)
                }
                if (!!clientData && values.addresses) {
                    setClientData({
                        ...clientData,
                        fullName: values.fullName ?? '',
                        title: values.title ?? '',
                        isCommunicationAddSame:
                            values?.isCommunicationAddSame ?? '',
                        dob: values?.dateOfBirth,
                        gender: values?.gender,
                        panNumber: values?.panNo ?? '',
                        aadharNumber: values?.aadhaarNo ?? '',
                        firstName: nameParts[0],
                        middleName:
                            nameParts.length > 2
                                ? nameParts.slice(1, -1).join(' ')
                                : '',
                        lastName:
                            nameParts.length > 1
                                ? nameParts[nameParts.length - 1]
                                : '',
                        customerAddresses: [
                            {
                                ...clientData?.customerAddresses?.[0],
                                addressType: 'Permanent',
                                addressLine1: values?.addresses[0]?.line1 ?? '',
                                addressLine2: values?.addresses[0]?.line2 ?? '',
                                cityName: values?.addresses[0]?.city ?? '',
                                stateName: values?.addresses[0]?.state ?? '',
                                pinCode: values?.addresses[0]?.pinCode,
                                countryName:
                                    values?.addresses[0]?.countryName ?? '',
                            },
                            {
                                ...clientData?.customerAddresses?.[1],
                                addressType: 'Communication',
                                addressLine1: values?.addresses[1]?.line1 ?? '',
                                addressLine2: values?.addresses[1]?.line2 ?? '',
                                cityName: values?.addresses[1]?.city ?? '',
                                stateName: values?.addresses[1]?.state ?? '',
                                pinCode: values?.addresses[1]?.pinCode,
                                countryName:
                                    values?.addresses[1]?.countryName ?? '',
                            },
                        ],
                    })
                }
            })(),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [
            clientData,
            customerId,
            kycSummaryForm,
            setActiveStep,
            setClientData,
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
        isApiLoading: updateAddresses.isLoading,
    }
}
