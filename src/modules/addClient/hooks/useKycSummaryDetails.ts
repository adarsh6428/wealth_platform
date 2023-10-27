import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { EAddClientSteps, useAddClientContext } from 'src/providers'
import { ISummaryDetails, kycSummaryResolver } from 'src/utilities'

export const useKycSummaryDetails = () => {
    const handleSubmit = useForm<ISummaryDetails>()
    const { clientData, isSkippingKyc, setClientData } = useAddClientContext()

    const { PersonalDetailFormSchema } = kycSummaryResolver(isSkippingKyc)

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
            aadhaarNo: clientData?.aadhaarCardNumber,
            dateOfBirth: new Date(),
            fullName: fullName ?? '',
            panNo: clientData?.panCardNumber ?? '',
            gender: clientData?.gender ?? '',
            permanentCommonAddressSame: clientData?.permanentCommonAddressSame,
            addresses: [
                {
                    line1: clientData?.addresses[0]?.addressline1,
                    line2: clientData?.addresses[0]?.addressline2,
                    state: clientData?.addresses[0]?.statename,
                    city: clientData?.addresses[0]?.cityname,
                    pinCode: clientData?.addresses[0]?.pinCode,
                },
                {
                    line1: clientData?.addresses[
                        clientData.permanentCommonAddressSame ? 0 : 1
                    ]?.addressline1,
                    line2: clientData?.addresses[
                        clientData.permanentCommonAddressSame ? 0 : 1
                    ]?.addressline2,
                    state: clientData?.addresses[
                        clientData.permanentCommonAddressSame ? 0 : 1
                    ]?.statename,
                    city: clientData?.addresses[
                        clientData.permanentCommonAddressSame ? 0 : 1
                    ]?.cityname,
                    pinCode:
                        clientData?.addresses[
                            clientData.permanentCommonAddressSame ? 0 : 1
                        ]?.pinCode,
                },
            ],
        },
    })

    const onSummaryDetailsSubmit = kycSummaryForm.handleSubmit((values) => {
        setActiveStep(EAddClientSteps.addDetail)
        if (clientData && values.addresses) {
            setClientData({
                ...clientData,
                title: values.title ?? '',
                permanentCommonAddressSame:
                    values?.permanentCommonAddressSame ?? '',
                dob: values?.dateOfBirth ?? new Date(),
                gender: values?.gender,
                panCardNumber: values?.panNo ?? '',
                aadhaarCardNumber: values?.aadhaarNo ?? '',
                addresses: [
                    {
                        ...clientData.addresses[0],
                        addressline1: values?.addresses[0]?.line1 ?? '',
                        addressline2: values?.addresses[0]?.line2 ?? '',
                        cityname: values?.addresses[0]?.city ?? '',
                        statename: values?.addresses[0]?.state ?? '',
                        pinCode: values?.addresses[0]?.pinCode,
                    },
                    {
                        ...clientData.addresses[1],
                        addressline1: values?.addresses[1]?.line1 ?? '',
                        addressline2: values?.addresses[1]?.line2 ?? '',
                        cityname: values?.addresses[1]?.city ?? '',
                        statename: values?.addresses[1]?.state ?? '',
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
