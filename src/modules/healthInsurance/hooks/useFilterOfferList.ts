import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { IHealthApiSetObjectState } from 'src/providers'
import { yup } from 'src/utilities'
import { useHealthApiValues } from './useUpdateHealthObj'

export const useFilterOfferList = ({
    apiHealthData,
    onCloseDialog,
}: {
    apiHealthData: IHealthApiSetObjectState
    onCloseDialog: () => void
}) => {
    const updateHealthObject = useHealthApiValues()

    const healthFilterForm = useForm({
        defaultValues: {
            sumAssured: 'Any',
            sumAssuredInput: 1000000,
            waitingPeriod: 'Any',
            insurer: ['Any'],
        },
        resolver: yupResolver(
            yup.object({
                sumAssured: yup.string().required(),
                sumAssuredInput: yup.number().when('sumAssured', {
                    is: (value: string) => value === 'Custom',
                    then: (schema) =>
                        schema
                            .required('Enter Sum Assured')
                            .min(
                                500000, // TODO: Confirm the minValue
                                'Sum Assured must be greater than or equal to 500000'
                            )
                            .typeError('Enter Sum Assured'),
                }),
                waitingPeriod: yup.string().required(),
                insurer: yup.array().of(yup.string()).required().min(1),
            })
        ),
    })

    const handleResetValues = () => {
        healthFilterForm.reset()
        const updatedPolicyDetails = apiHealthData.PolicyDetails.filter(
            (item) => item.key !== '@PR_SA'
        )
        updateHealthObject('PolicyDetails', updatedPolicyDetails)
    }

    const handleSaveFilters = () => {
        healthFilterForm.handleSubmit((values) => {
            const updatePolicyDetails = (
                newPolicyDetails: IHealthApiSetObjectState['PolicyDetails']
            ) => {
                updateHealthObject('PolicyDetails', newPolicyDetails)
                // TODO: Refetch the API if necessary
            }

            // Sum Assured
            let sumAssured = '0'
            const PR_SA_KEY = '@PR_SA'
            const isPRSAPresent = !!apiHealthData.PolicyDetails.some(
                (item) => item.key === PR_SA_KEY
            )

            if (values.sumAssured === 'Any') {
                if (isPRSAPresent) {
                    const updatedPolicyDetails =
                        apiHealthData.PolicyDetails.filter(
                            (item) => item.key !== PR_SA_KEY
                        )
                    updatePolicyDetails(updatedPolicyDetails)
                }
            } else {
                sumAssured =
                    values.sumAssured === 'Custom'
                        ? values.sumAssuredInput?.toString() ?? ''
                        : values.sumAssured ?? ''

                const updateOrAddPolicyDetail = (
                    details: IHealthApiSetObjectState['PolicyDetails'],
                    key: string,
                    value: string
                ): IHealthApiSetObjectState['PolicyDetails'] => {
                    const detailIndex = details.findIndex(
                        (item) => item.key === key
                    )
                    if (detailIndex !== -1) {
                        return details.map((item, index) =>
                            index === detailIndex ? { ...item, value } : item
                        )
                    }
                    return [...details, { key, value }]
                }

                const updatedPolicyDetails = updateOrAddPolicyDetail(
                    apiHealthData.PolicyDetails,
                    PR_SA_KEY,
                    sumAssured
                )

                updatePolicyDetails(updatedPolicyDetails)
            }

            // Waiting Period
            // TODO: Add Waiting Period Filter

            // Insurer
            // TODO: add insurer filter

            onCloseDialog()

            // TODO: This refetch is not working
            // debugger
        })()
    }

    return { healthFilterForm, handleResetValues, handleSaveFilters }
}
