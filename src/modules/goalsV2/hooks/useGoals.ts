import { AxiosError } from 'axios'
import { useFormContext } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useAddClientContext, useLoginStore } from 'src/providers'
import { useGoalsContext } from 'src/providers/goalsV2'
import { IPostGoals, IPostGoalsOld } from 'src/utilities/types'
import { GoalsSchema } from '../goals.constants'

export const useGoals = () => {
    const { updateErrorMessage, clientData } = useAddClientContext()
    const { customerId } = useParams()
    const {
        selectedLifeStage,
        selectedGoalValues,
        goalsCalculatedResult,
        setIsReadyToInitiate,
        skippedGoals,
    } = useGoalsContext()

    const form = useFormContext()

    const getRequiredData = () => {
        const goals = selectedGoalValues.map((goalId) => {
            const inputFields = form.getValues(goalId)
            const input = JSON.stringify(inputFields)
            const goalCalculatedResult = goalsCalculatedResult?.[goalId]
            const output = JSON.stringify(goalCalculatedResult ?? null)
            return {
                goalId,
                goalName: GoalsSchema[goalId].title,
                isSkipped: skippedGoals.includes(goalId),
                input,
                output,
                totalRequirement: goalCalculatedResult?.goalAmount ?? 0,
                existingFund: goalCalculatedResult?.currentSavings ?? 0,
                currentGoalValue: goalCalculatedResult?.targetAmount ?? 0,
                newInvestmentValue:
                    goalCalculatedResult?.monthlyInvestment ?? 0,

                futureGoalValue:
                    goalCalculatedResult?.totalAmountWithInflation ?? 0,
                pendingGap: goalCalculatedResult?.totalAmountWithInflation ?? 0,
                originalGap:
                    goalCalculatedResult?.totalAmountWithInflation ?? 0,
                percentCompletion: 0,
                timeToAccomplish: goalCalculatedResult?.yearsOfInvestment ?? 0,
            }
        })
        return goals
    }

    const postUserGoals = useMutation(
        ['postGoals'],
        (values: IPostGoalsOld) =>
            authAxios.post(getApiUrl('postGoals'), values),
        {
            onSuccess: () => setIsReadyToInitiate(true),
            onError: (error: AxiosError) => updateErrorMessage(error.message),
        }
    )

    // const nameArray = [
    //     clientData?.firstName,
    //     clientData?.middleName,
    //     clientData?.lastName,
    // ]
    // const concatName = nameArray.filter((name) => !!name)
    // const fullName = concatName.join(' ')
    const { userLoggedInData } = useLoginStore()
    const onGoalsSubmit = (selectedRiskOption: string) => {
        // if (clientData) {
        postUserGoals.mutate({
            customerId: customerId ?? '',
            lifeStageID: selectedLifeStage ?? '',
            riskProfile: selectedRiskOption,
            addedBy: `${userLoggedInData?.userid}`,
            goals: getRequiredData(),
        })
        // }
    }

    return {
        onGoalsSubmit,
    }
}
