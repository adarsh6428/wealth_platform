import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { differenceInYears } from 'date-fns'
import { useCallback, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { calculateInvestment } from 'src/modules/goalsV2/goals.calculation'
import {
    GoalsSchema,
    TGoalSchemaKey,
    getFormValidationSchema,
} from 'src/modules/goalsV2/goals.constants'
import {
    IFnaGoalContext,
    IGoalsContext,
    useAddClientContext,
    useLoginStore,
} from 'src/providers'
import {
    IClientGoals,
    IParsedClientGoals,
    IPostGoals,
    IRetirementData,
    Nullable,
    TRetirementSchema,
    retirementFormResolver,
} from 'src/utilities'

export const useGoal = () => {
    const { userLoggedInData } = useLoginStore()
    const { customerId } = useParams()
    const { updateErrorMessage } = useAddClientContext()

    const [clientGoalsData, setClientGoalsData] =
        useState<Nullable<IParsedClientGoals>>(null)

    const [selectedGoals, setSelectedGoals] = useState<
        IFnaGoalContext['selectedGoals']
    >([])

    const [skippedGoals, setSkippedGoals] = useState<
        IGoalsContext['skippedGoals']
    >([])

    const [retirementData, setRetirementData] =
        useState<Nullable<IRetirementData>>(null)

    const retirementForm = useForm<TRetirementSchema>({
        resolver: yupResolver(retirementFormResolver),
        mode: 'all',
    })

    const deleteGoal = useMutation(
        ['deleteGoals'],
        (id: string) =>
            authAxios.put(
                getApiUrl('deleteGoal', {
                    customerId: customerId ?? '',
                    goalId: id,
                })
            ),
        {
            onSuccess: (_, id) => {
                setClientGoalsData((prev) => {
                    if (!prev) return prev
                    return {
                        ...prev,
                        goalsDetails: prev?.goalsDetails?.filter(
                            (goal) => goal.goalId !== id
                        ),
                    }
                })
                setSelectedGoals((prev) => prev.filter((goal) => goal !== id))
                setSkippedGoals((prev) => prev.filter((goal) => goal !== id))
            },
        }
    )
    const handleDeleteGoals = useCallback(async () => {
        const goalsToDelete = clientGoalsData?.goalsDetails?.filter(
            (goal) => !selectedGoals.includes(goal.goalId)
        )
        const deletedGoalIDs = goalsToDelete?.map((goal) => goal.goalId)
        const apiCalls =
            deletedGoalIDs?.map((id) => deleteGoal.mutateAsync(id)) ?? []
        await Promise.all(apiCalls)
    }, [clientGoalsData?.goalsDetails, deleteGoal, selectedGoals])

    const [goalsCalculatedResult, setGoalsCalculatedResult] = useState<
        Nullable<
            Partial<
                Record<
                    (typeof selectedGoals)[0],
                    {
                        detailsInComplete: boolean
                        monthlyInvestment: number
                        targetAmount: number
                        totalAmountWithInflation: number
                        yearsOfInvestment: number
                        currentSavings: number
                        goalAmount: number
                    }
                >
            >
        >
    >(null)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const goalsForm = useForm<any>({
        resolver: yupResolver(getFormValidationSchema(selectedGoals)),
    })

    const getClientGoals = useQuery(
        ['getGoals'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getGoals', { customerId: customerId ?? '' })
            ),

        {
            onSuccess: (res) => {
                const resData: IClientGoals = res?.data.response
                // Remove duplicate goals till backend handles it - also filter incorrect goal ids
                const filteredGoals = resData.goalsDetails
                    .filter(
                        (goal, index, self) =>
                            index ===
                            self.findIndex(
                                (item) => item.goalId === goal.goalId
                            )
                    )
                    .filter(({ goalId }) =>
                        Object.keys(GoalsSchema).includes(goalId)
                    )
                const result = { ...resData, goals: filteredGoals }

                const parsedGoals = result?.goals?.map((goal) => {
                    const input = JSON.parse(goal.input)
                    const output = JSON.parse(goal.output)
                    return { ...goal, input, output }
                })

                const setFormValues = parsedGoals.reduce(
                    (formValuesObj, goal) => ({
                        ...formValuesObj,
                        [goal.goalId]: goal.input,
                    }),
                    {}
                )

                goalsForm.reset(setFormValues)

                const selectedGoals: IGoalsContext['selectedGoalValues'] =
                    result?.goals.map((goal) => goal?.goalId)
                setClientGoalsData({ ...result, goalsDetails: parsedGoals })

                const retirementGoal = filteredGoals.find(
                    ({ goalId }) => goalId === 'RE'
                )
                if (retirementGoal) {
                    const input = JSON.parse(retirementGoal.input)
                    setRetirementData({
                        formValues: input,
                        goalFields: retirementGoal,
                    })
                    retirementForm.reset(input)
                }

                setSelectedGoals(selectedGoals)
                setSkippedGoals(
                    parsedGoals
                        .filter(({ isSkipped }) => isSkipped)
                        .map(({ goalId }) => goalId)
                )
            },
            onError: (error: AxiosError) => updateErrorMessage(error.message),
            enabled: !!customerId && !clientGoalsData?.customerId,
        }
    )

    const calculateInvestmentForGoals = useCallback(
        (updatedSkippedGoals?: TGoalSchemaKey[]) => {
            const goalsWithValues = selectedGoals.filter(
                (goal) => !(updatedSkippedGoals ?? skippedGoals).includes(goal)
            )
            const calculationForGoal = (curr: (typeof selectedGoals)[0]) => {
                let result
                const values = goalsForm.getValues(curr)

                switch (curr) {
                    case 'CE':
                        if (Number(values?.count) === 1) {
                            result = calculateInvestment({
                                goalAmount: Number(
                                    values?.elderCollegeFee || 0
                                ),
                                yearsOfInvestment:
                                    Number(values?.elderCollegeAge || 0) -
                                    Number(values?.elderAge || 0),
                                currentSavings: Number(
                                    values?.elderSavings || 0
                                ),
                            })
                        }
                        if (Number(values?.count) === 2) {
                            const fundsForElderChild = calculateInvestment({
                                goalAmount: Number(
                                    values?.elderCollegeFee || 0
                                ),
                                yearsOfInvestment:
                                    Number(values?.elderCollegeAge || 0) -
                                    Number(values?.elderAge || 0),
                                currentSavings: Number(
                                    values?.elderSavings || 0
                                ),
                            })
                            const fundsForOtherChild = calculateInvestment({
                                goalAmount: Number(
                                    values?.youngerCollegeFee || 0
                                ),
                                yearsOfInvestment:
                                    Number(values?.youngerCollegeAge || 0) -
                                    Number(values?.youngerAge || 0),
                                currentSavings: Number(
                                    values?.youngerSavings || 0
                                ),
                            })
                            result = {
                                monthlyInvestment:
                                    fundsForOtherChild.monthlyInvestment +
                                    fundsForElderChild.monthlyInvestment,
                                targetAmount:
                                    fundsForOtherChild.targetAmount +
                                    fundsForElderChild.targetAmount,
                                totalAmountWithInflation:
                                    fundsForOtherChild.totalAmountWithInflation +
                                    fundsForElderChild.totalAmountWithInflation,
                            }
                        }

                        break
                    case 'CM':
                        if (Number(values?.count) === 1) {
                            result = calculateInvestment({
                                goalAmount: Number(
                                    values?.elderMarriageExpense || 0
                                ),
                                yearsOfInvestment:
                                    Number(values?.elderMarriageAge || 0) -
                                    Number(values?.elderAge || 0),
                                currentSavings: Number(
                                    values?.elderSavings || 0
                                ),
                            })
                        }
                        if (Number(values?.count) === 2) {
                            const fundsForElderChild = calculateInvestment({
                                goalAmount: Number(
                                    values?.elderCollegeFee || 0
                                ),
                                yearsOfInvestment:
                                    Number(values?.elderCollegeAge || 0) -
                                    Number(values?.elderAge || 0),
                                currentSavings: Number(
                                    values?.elderSavings || 0
                                ),
                            })
                            const fundsForOtherChild = calculateInvestment({
                                goalAmount: Number(
                                    values?.youngerMarriageExpense || 0
                                ),
                                yearsOfInvestment:
                                    Number(values?.youngerMarriageAge || 0) -
                                    Number(values?.youngerAge || 0),
                                currentSavings: Number(
                                    values?.youngerSavings || 0
                                ),
                            })
                            result = {
                                monthlyInvestment:
                                    fundsForOtherChild.monthlyInvestment +
                                    fundsForElderChild.monthlyInvestment,
                                targetAmount:
                                    fundsForOtherChild.targetAmount +
                                    fundsForElderChild.targetAmount,
                                totalAmountWithInflation:
                                    fundsForOtherChild.totalAmountWithInflation +
                                    fundsForElderChild.totalAmountWithInflation,
                            }
                        }

                        break
                    case 'DH':
                        result = calculateInvestment({
                            goalAmount: Number(values?.goalAmount || 0),
                            yearsOfInvestment: differenceInYears(
                                new Date(values?.futureYear || new Date()),
                                new Date()
                            ),
                            currentSavings: Number(values?.investments || 0),
                        })
                        break
                    case 'RE':
                        result = calculateInvestment({
                            goalAmount: Number(values?.annualExpenses || 0),
                            yearsOfInvestment:
                                Number(values?.retireAge || 0) -
                                Number(values?.age || 0),
                            currentSavings:
                                Number(values?.PFMonthly || 0) +
                                Number(values?.PFTillDate || 0) +
                                Number(values?.otherInvestments || 0),
                        })
                        break
                    case 'DC':
                        result = calculateInvestment({
                            goalAmount: Number(values?.goalAmount || 0),
                            yearsOfInvestment: differenceInYears(
                                new Date(values?.futureYear || new Date()),
                                new Date()
                            ),
                            currentSavings: Number(values?.investments || 0),
                        })
                        break

                    case 'VP':
                        result = calculateInvestment({
                            goalAmount: Number(values?.goalAmount || 0),
                            yearsOfInvestment: differenceInYears(
                                new Date(values?.futureYear || new Date()),
                                new Date()
                            ),
                            currentSavings: Number(values?.investments || 0),
                        })
                        break
                    case 'WC':
                        result = calculateInvestment({
                            goalAmount: Number(values?.goalAmount || 0),
                            yearsOfInvestment: differenceInYears(
                                new Date(values?.futureYear || new Date()),
                                new Date()
                            ),
                            currentSavings: Number(values?.investments || 0),
                        })
                        break
                    case 'SE':
                        result = calculateInvestment({
                            goalAmount: Number(values?.goalAmount || 0),
                            yearsOfInvestment: Number(values?.timeToGoal || 0),
                            currentSavings: Number(values?.investments || 0),
                        })
                        break
                    case 'CG':
                        result = calculateInvestment({
                            goalAmount: Number(values?.goalAmount || 0),
                            yearsOfInvestment: Number(values?.timeToGoal || 0),
                            currentSavings: Number(values?.investments || 0),
                        })
                        break
                    default:
                        result = {
                            detailsInComplete: true,
                            monthlyInvestment: 0,
                            targetAmount: 0,
                            totalAmountWithInflation: 0,
                        }
                        break
                }
                return result
            }

            const finalCalculation = goalsWithValues.reduce(
                (acc, curr) => ({
                    ...acc,
                    [curr]: calculationForGoal(curr),
                }),
                {} as Nullable<
                    Partial<
                        Record<
                            (typeof selectedGoals)[0],
                            {
                                detailsInComplete: boolean
                                monthlyInvestment: number
                                targetAmount: number
                                totalAmountWithInflation: number
                                yearsOfInvestment: number
                                currentSavings: number
                                goalAmount: number
                            }
                        >
                    >
                >
            )

            setGoalsCalculatedResult(finalCalculation)
            return finalCalculation
        },
        [goalsForm, selectedGoals, skippedGoals]
    )

    const postUserGoals = useMutation(
        ['postGoals'],
        (values: IPostGoals) => authAxios.post(getApiUrl('postGoals'), values),
        {
            onSuccess: () => getClientGoals.refetch(),
            onError: (error: AxiosError) => updateErrorMessage(error.message),
        }
    )

    const onGoalsSubmit = useCallback(
        (updatedSkippedGoals?: TGoalSchemaKey[]) => {
            const goalsCalculatedResult =
                calculateInvestmentForGoals(updatedSkippedGoals)
            const goals = selectedGoals.map((goalId) => {
                const isSkipped = (
                    updatedSkippedGoals ?? skippedGoals
                ).includes(goalId)
                const inputFields = goalsForm.getValues(goalId)
                const input = JSON.stringify(inputFields)
                const goalCalculatedResult = goalsCalculatedResult?.[goalId]
                const output = JSON.stringify(goalCalculatedResult ?? null)
                return {
                    goalId,
                    goalName: GoalsSchema[goalId].title,
                    isSkipped,
                    input,
                    output,
                    totalRequirement: goalCalculatedResult?.goalAmount ?? 0,
                    existingFund: goalCalculatedResult?.currentSavings ?? 0,
                    currentGoalValue: goalCalculatedResult?.targetAmount ?? 0,
                    newInvestmentValue:
                        goalCalculatedResult?.monthlyInvestment ?? 0,

                    futureGoalValue:
                        goalCalculatedResult?.totalAmountWithInflation ?? 0,
                    pendingGap:
                        goalCalculatedResult?.totalAmountWithInflation ?? 0,
                    originalGap:
                        goalCalculatedResult?.totalAmountWithInflation ?? 0,
                    percentCompletion: 0,
                    timeToAccomplish:
                        goalCalculatedResult?.yearsOfInvestment ?? 0,
                }
            })

            postUserGoals.mutate({
                customerId: customerId ?? '',
                // lifeStageID: selectedLifeStage ?? '',
                // riskProfile: clientGoalsData?.riskProfile ?? '',
                addedBy: `${userLoggedInData?.userid}`,
                goals,
            })
        },
        [
            calculateInvestmentForGoals,
            customerId,
            goalsForm,
            postUserGoals,
            selectedGoals,
            skippedGoals,
            userLoggedInData?.userid,
        ]
    )

    const value = useMemo(
        () => ({
            deleteGoal,
            goalsForm,
            retirementData,
            setRetirementData,
            retirementForm,
            selectedGoals,
            setSelectedGoals,
            skippedGoals,
            setSkippedGoals,
            calculateInvestmentForGoals,
            goalsCalculatedResult,
            clientGoalsData,
            setClientGoalsData,
            handleDeleteGoals,
            onGoalsSubmit,
        }),
        [
            deleteGoal,
            goalsForm,
            retirementData,
            retirementForm,
            selectedGoals,
            skippedGoals,
            calculateInvestmentForGoals,
            goalsCalculatedResult,
            clientGoalsData,
            handleDeleteGoals,
            onGoalsSubmit,
        ]
    )
    return value
}
