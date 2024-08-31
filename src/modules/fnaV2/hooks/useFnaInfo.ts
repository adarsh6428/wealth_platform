import { differenceInYears } from 'date-fns'
import { useState } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { calculateInvestment } from 'src/modules/goalsV2/goals.calculation'
import { useCustomerContext, useLoginStore } from 'src/providers'
import { useFnaGoalContext } from 'src/providers/fnaV2'
import { Goal, IPostFna, IPostGoals, TRetirementSchema } from 'src/utilities'
import { RetirementQuestions } from '../constants/fnaV2.constants'
import { calculateFNA, calculateFNAScore } from '../helper'

export const useFnaInfo = () => {
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { customerId } = useParams()
    const {
        postUserFNA,
        retirementData,
        setRetirementData,
        fnaForm,
        retirementForm,
        allFna,
        handleGeneratePDF,
        setIsGeneratingPdf,
    } = useFnaGoalContext()
    const [showFnaPreview, setShowFnaPreview] = useState(false)
    const [showScore, setShowScore] = useState(false)
    const { customerData } = useCustomerContext()
    const queryClient = useQueryClient()

    const onRetirementSubmit = (values: TRetirementSchema) => {
        const age = differenceInYears(
            new Date(),
            new Date(customerData?.dob ?? '')
        )
        const retirementGoalResult = calculateInvestment({
            goalAmount: Number(values?.corpus ?? 0),
            yearsOfInvestment:
                Number(values?.retireAge ?? 0) - Number(age ?? 0),
            currentSavings: Number(values?.saved ?? 0),
        })
        const input = JSON.stringify(values)
        const output = JSON.stringify(retirementGoalResult ?? null)
        const requiredFields: Goal = {
            goalId: RetirementQuestions.value as 'RE',
            goalName: RetirementQuestions.label,
            isSkipped: false,
            input,
            output,
            totalRequirement: retirementGoalResult?.goalAmount ?? 0,
            existingFund: retirementGoalResult?.currentSavings ?? 0,
            currentGoalValue: retirementGoalResult?.targetAmount ?? 0,
            newInvestmentValue: retirementGoalResult?.monthlyInvestment ?? 0,
            futureGoalValue:
                retirementGoalResult?.totalAmountWithInflation ?? 0,
            pendingGap: retirementGoalResult?.totalAmountWithInflation ?? 0,
            originalGap: retirementGoalResult?.totalAmountWithInflation ?? 0,
            percentCompletion: 0,
            timeToAccomplish: retirementGoalResult?.yearsOfInvestment ?? 0,
        }

        setRetirementData({ formValues: values, goalFields: requiredFields })
        // return requiredFields
    }

    const postUserGoals = useMutation(
        ['postGoals'],
        (values: IPostGoals) => authAxios.post(getApiUrl('postGoals'), values),
        {
            onSuccess: () => {},
            onError: (error) => console.log(error),
        }
    )

    const handleSubmitRetirementGoal = () => {
        if (!retirementData) return
        // const lifeStageID = spendingOverview.fields
        //     .find((field) => field.value === 'lifeStage')
        //     ?.options?.find((option) => option.value === lifeStage)?.optionId
        // const riskProfile = investingAttitude.fields
        //     .find((field) => field.value === 'investingPhilosophy')
        //     ?.options?.find((option) => option.value === investingPhilosophy)
        //     ?.optionId
        postUserGoals.mutate({
            customerId: customerData?.customerId ?? '',
            addedBy: `${userLoggedInData?.userid}`,
            goals: [retirementData.goalFields],
        })
    }

    const handleNext = () => {
        fnaForm?.handleSubmit((values) => {
            if (!customerData) return
            const result = calculateFNA({
                customerData,
                values,
                retirementData,
            })
            const score = calculateFNAScore(result)

            // ---- separate post for each FNA ----
            // const backupPostBody: IPostFna = {
            //     customerId: customerData?.customerId,
            //     fnaId: 'BS',
            //     inputJson: JSON.stringify(values),
            //     outputJson: JSON.stringify(result.backupSavings),
            //     fNAScore: score.backupSavingsScore,
            //     custFNAScore: score.totalScore,
            //     custFNAComplPercent: (score.totalScore / 10) * 100,
            // }
            // const lifePostBody: IPostFna = {
            //     customerId: customerData?.customerId,
            //     fnaId: 'LP',
            //     inputJson: JSON.stringify(values),
            //     outputJson: JSON.stringify(result.lifeProtection),
            //     fNAScore: score.lifeProtectionScore,
            //     custFNAScore: score.totalScore,
            //     custFNAComplPercent: (score.totalScore / 10) * 100,
            // }
            // const medicalPostBody: IPostFna = {
            //     customerId: customerData?.customerId,
            //     fnaId: 'ME',
            //     inputJson: JSON.stringify(values),
            //     outputJson: JSON.stringify(result.medical),
            //     fNAScore: score.medicalScore,
            //     custFNAScore: score.totalScore,
            //     custFNAComplPercent: (score.totalScore / 10) * 100,
            // }
            // const bodyArray = [backupPostBody, lifePostBody, medicalPostBody]
            // bodyArray.forEach((body) => {
            //     postUserFNA?.mutate(body)
            // })

            // ---- single post for all FNA ----
            const postBody: IPostFna = {
                customerId: customerData?.customerId,
                fnaId: 'all',
                inputJson: JSON.stringify({
                    ...(allFna?.input ?? {}),
                    formValues: values,
                    updatedAt: new Date(),
                }),
                outputJson: JSON.stringify(result),
                fNAScore: score.totalScore,
                custFNAScore: score.totalScore,
                custFNAComplPercent: (score.totalScore / 10) * 100,
            }
            postUserFNA?.mutate(postBody, {
                onSuccess: () => {
                    setIsGeneratingPdf(true)
                    queryClient
                        .refetchQueries(['getCustomerFNAs', customerId])
                        .then(() =>
                            // using setTimeout to execute pdf generation after state is updated
                            setTimeout(() =>
                                handleGeneratePDF({ customerShare: true })
                            )
                        )
                        .catch(() => setIsGeneratingPdf(false))
                },
            })

            handleSubmitRetirementGoal()

            setShowScore(true)
        })()
    }
    const handlePreview = fnaForm?.handleSubmit(() => setShowFnaPreview(true))
    return {
        onRetirementSubmit,
        fnaForm,
        retirementForm,
        handleNext,
        setShowFnaPreview,
        showFnaPreview,
        handlePreview,
        showScore,
        setShowScore,
        retirementData,
        setRetirementData,
    }
}
