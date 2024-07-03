import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { useClientFamily } from 'src/modules/clientProfile'
import { useCustomerContext, useHealthContext } from 'src/providers'
import {
    IHealthApiSetObjectState,
    ISelectedCheckbox,
    calculateAge,
} from 'src/utilities'
import { useInsureGroup } from './useInsureGroup'
import { useHealthApiValues } from './useUpdateHealthObj'

export const useCoverageOtherDetails = () => {
    const navigate = useNavigate()
    const insureGroup = useInsureGroup()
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

            const insurerData = () => {
                const checkboxes: ISelectedCheckbox[] = []

                ;(values.insurerMemberGroup as typeof insureGroup)?.forEach(
                    (group) => {
                        group.insurerMember?.forEach((member) => {
                            if (member.isActive) {
                                const dob = member.dob
                                    ? new Date(member.dob)
                                    : null
                                const formattedDOB = dob
                                    ? `${dob.getDate()}-${dob.getMonth() + 1}-${dob.getFullYear()}`
                                    : ''
                                const gender = [
                                    'gmother',
                                    'mother',
                                    'daughter',
                                    'motherinlaw',
                                ].includes(member.memberType ?? '')
                                    ? 'F'
                                    : 'M'
                                const category =
                                    calculateAge(member.dob ?? '') < 18
                                        ? 'C'
                                        : 'A'

                                const insuredInputs = [
                                    { key: '@INSUREDDOB', value: formattedDOB },
                                    { key: '@INSUREDGENDER', value: gender },
                                    {
                                        key: '@INSUREDCATEGORY',
                                        value: category,
                                    },
                                    {
                                        key: '@INSURED_RD_CI_SA',
                                        value: '',
                                    },
                                    {
                                        key: '@INSUREDRELATIONSHIP',
                                        value: member.memberType?.toUpperCase(),
                                    },
                                ]

                                checkboxes.push({
                                    InsuredInputs: insuredInputs,
                                })
                            }
                        })
                    }
                )

                return checkboxes
            }

            // Store data in URL

            const params = new URLSearchParams({
                diseases: isHavingDiseases,
                coverType: values.coverType,
                insurerData: encodeURIComponent(JSON.stringify(insurerData())),
                // serializeData: encodeURIComponent(JSON.stringify(values)),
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
