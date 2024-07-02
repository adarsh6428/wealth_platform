import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { useClientFamily } from 'src/modules/clientProfile'
import { useCustomerContext, useHealthContext } from 'src/providers'
import { IHealthApiSetObjectState } from 'src/utilities'
import { useHealthApiValues } from './useUpdateHealthObj'

export const useCoverageOtherDetails = () => {
    const navigate = useNavigate()
    const { customerId, insuranceType } = useParams()

    const form = useFormContext()
    const formDiseaesStatus = form.watch('insuredMembersDiseases')

    const { familyDetails } = useClientFamily()
    const { apiHealthData } = useHealthContext()
    const { customerData } = useCustomerContext()
    const updateHealthObject = useHealthApiValues()

    const handleDiseasesSelect = (value: string) => {
        const currentObj = formDiseaesStatus?.find(
            (item: { diseaseName: string }) => item.diseaseName === value
        )
        if (currentObj) {
            form.setValue(
                'insuredMembersDiseases',
                formDiseaesStatus?.filter(
                    (item: { diseaseName: string }) =>
                        item.diseaseName !== value
                )
            )
        } else {
            form.setValue('insuredMembersDiseases', [
                ...(formDiseaesStatus ?? []),
                {
                    diseaseName: value,
                    diseaseStartMonth: null,
                    dieasesPrescriptionDetails: '',
                },
            ])
        }
    }

    const handleHealthFormSubmit = () => {
        form.handleSubmit((values) => {
            const updatedValueCoverage = values.coverType
            let updatedPolicyDetails = apiHealthData?.PolicyDetails.map(
                (entry) =>
                    entry.key === '@COVERAGETYPE'
                        ? { ...entry, value: updatedValueCoverage }
                        : entry
            )

            const isHavingDiseases = values.insuredMembersDiseases.find(
                (item: { diseaseName: string }) =>
                    item.diseaseName === 'None of Above'
            )
                ? 'N'
                : 'Y'
            updatedPolicyDetails = updatedPolicyDetails?.map((entry) =>
                entry.key === '@PED'
                    ? { ...entry, value: isHavingDiseases }
                    : entry
            ) as IHealthApiSetObjectState['PolicyDetails']

            updateHealthObject('PolicyDetails', updatedPolicyDetails)

            // Store data in URL
            const params = new URLSearchParams({
                serializeData: encodeURIComponent(JSON.stringify(values)),
            })

            navigate(
                `/${customerId}/health-insurance/${insuranceType}/plans?${params.toString()}`
            )
        })()
    }

    const proposerInsuredOptions = useMemo(
        () => [
            {
                label: `${customerData?.firstName} (Self)`,
                value: customerData?.customerId ?? '',
            },
            ...familyDetails.flatMap((memberType) =>
                memberType.value.map((memberInfo) => ({
                    label: memberInfo.name,
                    value: memberInfo.customerId,
                }))
            ),
        ],
        [customerData?.customerId, customerData?.firstName, familyDetails]
    )

    return {
        form,
        apiHealthData,
        formDiseaesStatus,
        handleDiseasesSelect,
        proposerInsuredOptions,
        handleHealthFormSubmit,
    }
}
