import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useClientFamily } from 'src/modules/clientProfile'
import {
    IHealthApiSetObjectState,
    useCustomerContext,
    useHealthContext,
} from 'src/providers'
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

    const [searchParams, setSearchParams] = useSearchParams()

    const handleHealthFormSubmit = () => {
        form.handleSubmit((values) => {
            // TODO: maybe have to handle data in future, so save in provider or URL
            // Update the Coverage Type on health obj
            // console.log(values.coverType)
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

            // console.log(updatedPolicyDetails)
            // searchParams.set('coverType', values.coverType)
            // setSearchParams(searchParams)
            // setSearchParams()
            // console.log(values)
            // const url = `coverType=${values.coverType}&insurer=${values.proposerInsured.join(',')}`
            const urlData = encodeURIComponent(JSON.stringify(values))
            navigate(
                `/${customerId}/health-insurance/${insuranceType}/plans?serializeData=${urlData}`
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
