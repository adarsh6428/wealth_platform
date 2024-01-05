import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import { kycSummaryResolver, yup } from 'src/utilities'
import { ReverseGenderMap, maxDOB } from '../constant'

export const useKycSummaryDetails = () => {
    const { clientData, isSkippingKyc, setClientData, userType } =
        useAddClientContext()

    const { PersonalDetailFormSchema } = kycSummaryResolver(isSkippingKyc)
    const [searchParam, setSearchParam] = useSearchParams()

    const { setActiveStep } = useAddClientContext()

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
                  clientData?.permanentCommonAddressSame
                      ? address.addressType === 'Permanent'
                      : address.addressType === 'Communication'
              )
            : clientData?.customerAddresses?.find((address) =>
                  clientData?.permanentCommonAddressSame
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
            permanentCommonAddressSame: clientData?.permanentCommonAddressSame,
            addresses: [
                {
                    line1: clientPermanentAddress?.addressLine1,
                    line2: clientPermanentAddress?.addressLine2,
                    state: clientPermanentAddress?.stateName ?? '',
                    city: clientPermanentAddress?.cityName,
                    pinCode: clientPermanentAddress?.pinCode,
                    countryName: clientPermanentAddress?.countryName ?? '',
                },
                {
                    line1: clientCommunicationAddress?.addressLine1,
                    line2: clientCommunicationAddress?.addressLine2,
                    state: clientCommunicationAddress?.stateName ?? '',
                    city: clientCommunicationAddress?.cityName,
                    pinCode: clientCommunicationAddress?.pinCode,
                    countryName: clientCommunicationAddress?.countryName ?? '',
                },
            ],
        },
    })
    type TPersonalDetailFormSchema = yup.InferType<
        typeof PersonalDetailFormSchema
    >
    const agentSubmitHandler = (values: TPersonalDetailFormSchema) => {
        const nameParts = values?.fullName?.split(' ') ?? []
        setActiveStep(EAddClientSteps.addDoc)
        if (!!clientData && values.addresses) {
            setClientData({
                ...clientData,
                fullName: values.fullName ?? '',
                title: values.title ?? '',
                permanentCommonAddressSame:
                    values?.permanentCommonAddressSame ?? '',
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
                    nameParts.length > 1 ? nameParts[nameParts.length - 1] : '',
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
    }
    const customerSubmitHandler = (values: TPersonalDetailFormSchema) => {
        const nameParts = values?.fullName?.split(' ') ?? []
        setActiveStep(EAddClientSteps.addDetail)
        if (!!clientData && values.addresses) {
            setClientData({
                ...clientData,
                fullName: values.fullName ?? '',
                title: values.title ?? '',
                permanentCommonAddressSame:
                    values?.permanentCommonAddressSame ?? '',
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
                    nameParts.length > 1 ? nameParts[nameParts.length - 1] : '',
                customerAddresses: [
                    {
                        ...clientData?.customerAddresses?.[0],
                        addressType: 'Permanent',
                        addressLine1: values?.addresses[0]?.line1 ?? '',
                        addressLine2: values?.addresses[0]?.line2 ?? '',
                        cityName: values?.addresses[0]?.city ?? '',
                        stateName: values?.addresses[0]?.state ?? '',
                        pinCode: values?.addresses[0]?.pinCode,
                        countryName: values?.addresses[0]?.countryName ?? '',
                    },
                    {
                        ...clientData?.customerAddresses?.[1],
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
    }
    const onSummaryDetailsSubmit = kycSummaryForm.handleSubmit((values) => {
        if (userType === 'agent') agentSubmitHandler(values)
        else customerSubmitHandler(values)
    })

    return {
        kycSummaryForm,
        onSummaryDetailsSubmit,
    }
}
