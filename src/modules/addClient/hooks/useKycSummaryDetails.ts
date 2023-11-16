import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import { ISummaryDetails, kycSummaryResolver } from 'src/utilities'
import { useAddKyc } from './useAddKyc'

export const useKycSummaryDetails = () => {
    const handleSubmit = useForm<ISummaryDetails>()
    const { clientData, isSkippingKyc, setClientData } = useAddClientContext()

    const { PersonalDetailFormSchema } = kycSummaryResolver(isSkippingKyc)
    console.log({ clientData })

    const { form } = useAddKyc()

    const { setActiveStep } = useAddClientContext()

    const nameArray = [
        clientData?.firstName,
        clientData?.middleName,
        clientData?.lastName,
    ]
    const friendlyNameArray = nameArray.filter((name) => !!name)
    const fullName = friendlyNameArray.join(' ')

    const kycSummaryForm = useForm({
        resolver: yupResolver(PersonalDetailFormSchema),
        defaultValues: {
            title: clientData?.title ?? '',
            aadhaarNo: clientData?.aadharNumber,
            dateOfBirth: clientData?.dob ?? new Date(),
            fullName: fullName ?? '',
            panNo: clientData?.panNumber ?? '',
            gender:
                clientData?.gender === 'female'
                    ? 'f'
                    : clientData?.gender === 'male'
                    ? 'm'
                    : 't',
            permanentCommonAddressSame: clientData?.permanentCommonAddressSame,
            addresses: [
                {
                    line1: clientData?.customerAddresses?.find(
                        (address) => address.addressType === 'Permanent'
                    )?.addressLine1,
                    line2: clientData?.customerAddresses?.find(
                        (address) => address.addressType === 'Permanent'
                    )?.addressLine2,
                    state: clientData?.customerAddresses?.find(
                        (address) => address.addressType === 'Permanent'
                    )?.stateName,
                    city: clientData?.customerAddresses?.find(
                        (address) => address.addressType === 'Permanent'
                    )?.cityName,
                    pinCode: clientData?.customerAddresses?.find(
                        (address) => address.addressType === 'Permanent'
                    )?.pinCode,
                },
                {
                    line1: clientData?.permanentCommonAddressSame
                        ? clientData?.customerAddresses?.find(
                              (address) => address.addressType === 'Permanent'
                          )?.addressLine1
                        : clientData?.customerAddresses?.find(
                              (address) =>
                                  address.addressType === 'Communication'
                          )?.addressLine1,
                    line2: clientData?.permanentCommonAddressSame
                        ? clientData?.customerAddresses?.find(
                              (address) => address.addressType === 'Permanent'
                          )?.addressLine2
                        : clientData?.customerAddresses?.find(
                              (address) =>
                                  address.addressType === 'Communication'
                          )?.addressLine2,
                    state: clientData?.permanentCommonAddressSame
                        ? clientData?.customerAddresses?.find(
                              (address) => address.addressType === 'Permanent'
                          )?.stateName
                        : clientData?.customerAddresses?.find(
                              (address) =>
                                  address.addressType === 'Communication'
                          )?.stateName,
                    city: clientData?.permanentCommonAddressSame
                        ? clientData?.customerAddresses?.find(
                              (address) => address.addressType === 'Permanent'
                          )?.cityName
                        : clientData?.customerAddresses?.find(
                              (address) =>
                                  address.addressType === 'Communication'
                          )?.cityName,
                    pinCode: clientData?.permanentCommonAddressSame
                        ? clientData?.customerAddresses?.find(
                              (address) => address.addressType === 'Permanent'
                          )?.pinCode
                        : clientData?.customerAddresses?.find(
                              (address) =>
                                  address.addressType === 'Communication'
                          )?.pinCode,
                },
            ],
        },
    })

    const onSummaryDetailsSubmit = kycSummaryForm.handleSubmit((values) => {
        const nameParts = values?.fullName?.split(' ') ?? []
        setActiveStep(EAddClientSteps.addDetail)
        if (clientData && values.addresses) {
            setClientData({
                ...clientData,
                fullName,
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
                lastName: nameParts[nameParts.length - 1],
                customerAddresses: [
                    {
                        ...clientData.customerAddresses[0],
                        addressType: 'Permanent',
                        addressLine1: values?.addresses[0]?.line1 ?? '',
                        addressLine2: values?.addresses[0]?.line2 ?? '',
                        cityName: values?.addresses[0]?.city ?? '',
                        stateName: values?.addresses[0]?.state ?? '',
                        pinCode: values?.addresses[0]?.pinCode,
                    },
                    {
                        ...clientData.customerAddresses[1],
                        addressType: 'Communication',
                        addressLine1: values?.addresses[1]?.line1 ?? '',
                        addressLine2: values?.addresses[1]?.line2 ?? '',
                        cityName: values?.addresses[1]?.city ?? '',
                        stateName: values?.addresses[1]?.state ?? '',
                        pinCode: values?.addresses[1]?.pinCode,
                    },
                ],
            })
        }
    })

    return {
        kycSummaryForm,
        onSummaryDetailsSubmit,
    }
}
