import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { differenceInYears } from 'date-fns'
import React, { useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { Outlet, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { calculateInvestment } from 'src/modules/goalsV2/goals.calculation'
import {
    GoalsSchema,
    getFormValidationSchema,
} from 'src/modules/goalsV2/goals.constants'
import { IClientGoalsOld, Nullable } from 'src/utilities'
import { useAddClientContext } from '..'
import { EGoalSteps, GoalsContext, IGoalsContext } from './context'

export const GoalsProvider: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const { updateErrorMessage } = useAddClientContext()

    const [clientGoalsData, setClientGoalsData] = useState<IClientGoalsOld>({
        customerId: '',
        lifeStageID: '',
        riskProfile: '',
        addedBy: '',
        goalsDetails: [],
    })

    const activeStep = (searchParams.get('activeStep') ??
        EGoalSteps.lifeStage) as EGoalSteps
    const [selectedLifeStage, setSelectedLifeStage] =
        useState<Nullable<string>>(null)

    // const filteredArray: IGoalsContext['selectedGoalValues'] =
    //     selectedGoals.filter(
    //         (item) =>
    //             item === 'DH' ||
    //             'CE' ||
    //             'RE' ||
    //             'DC' ||
    //             'VP' ||
    //             'CM' ||
    //             'WC' ||
    //             'SE' ||
    //             'CG'
    //     )

    const [selectedGoalValues, setSelectedGoalValues] = useState<
        IGoalsContext['selectedGoalValues']
    >([])

    const [skippedGoals, setSkippedGoals] = useState<
        IGoalsContext['skippedGoals']
    >([])

    const deleteGoals = useMutation(['deleteGoals'], (id: string) =>
        authAxios.put(
            getApiUrl('deleteGoal', {
                customerId: customerId ?? '',
                goalId: id,
            })
        )
    )
    const handleDeleteGoal = useCallback(() => {
        const goalsToDelete = clientGoalsData?.goalsDetails?.filter(
            (goal) =>
                !selectedGoalValues.includes(goal.goalId) &&
                !skippedGoals.includes(goal.goalId)
        )
        const deletedGoalIDs = goalsToDelete?.map((goal) => goal.goalId)
        deletedGoalIDs?.map((id) => deleteGoals.mutate(id))
    }, [
        clientGoalsData?.goalsDetails,
        deleteGoals,
        selectedGoalValues,
        skippedGoals,
    ])

    const [isReadyToInitiate, setIsReadyToInitiate] = useState(false)
    const [goalsCalculatedResult, setGoalsCalculatedResult] = useState<
        Nullable<
            Partial<
                Record<
                    (typeof selectedGoalValues)[0],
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
    const goalsWithValues = selectedGoalValues.filter(
        (goal) => !skippedGoals.includes(goal)
    )
    const [selectedRiskProfile, setSelectedRiskProfile] = useState<string>()
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const form = useForm<any>({
        resolver: yupResolver(getFormValidationSchema(goalsWithValues)),
    })

    const handleStepChange: IGoalsContext['setActiveStep'] = useCallback(
        (step) => {
            setSearchParams({ activeStep: step })
        },
        [setSearchParams]
    )

    const { customerId } = useParams()

    const getClientGoals = useQuery(
        ['getGoals'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getGoals', { customerId: customerId ?? '' })
            ),

        {
            onSuccess: (res) => {
                const resData: IClientGoalsOld = res?.data.response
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

                setSelectedRiskProfile(result?.riskProfile)
                setSelectedLifeStage(result?.lifeStageID)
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

                form.reset(setFormValues)

                const selectedGoals: IGoalsContext['selectedGoalValues'] =
                    result?.goals.map((goal) => goal?.goalId)
                setClientGoalsData({ ...result, goalsDetails: parsedGoals })

                setSelectedGoalValues(selectedGoals)
                setSkippedGoals(
                    parsedGoals
                        .filter(({ isSkipped }) => isSkipped)
                        .map(({ goalId }) => goalId)
                )
                if (resData?.goalsDetails.length === 0) {
                    handleStepChange(EGoalSteps.lifeStage)
                }
            },
            onError: (error: AxiosError) => updateErrorMessage(error.message),
            enabled: !!customerId && !clientGoalsData?.customerId,
        }
    )
    const calculateInvestmentForGoals = useCallback(() => {
        const calculationForGoal = (curr: (typeof selectedGoalValues)[0]) => {
            let result
            const values = form.getValues(curr)

            switch (curr) {
                case 'CE':
                    if (Number(values?.count) === 1) {
                        result = calculateInvestment({
                            goalAmount: Number(values?.elderCollegeFee ?? 0),
                            yearsOfInvestment:
                                Number(values?.elderCollegeAge ?? 0) -
                                Number(values?.elderAge ?? 0),
                            currentSavings: Number(values?.elderSavings ?? 0),
                        })
                    }
                    if (Number(values?.count) === 2) {
                        const fundsForElderChild = calculateInvestment({
                            goalAmount: Number(values?.elderCollegeFee ?? 0),
                            yearsOfInvestment:
                                Number(values?.elderCollegeAge ?? 0) -
                                Number(values?.elderAge ?? 0),
                            currentSavings: Number(values?.elderSavings ?? 0),
                        })
                        const fundsForOtherChild = calculateInvestment({
                            goalAmount: Number(values?.youngerCollegeFee ?? 0),
                            yearsOfInvestment:
                                Number(values?.youngerCollegeAge ?? 0) -
                                Number(values?.youngerAge ?? 0),
                            currentSavings: Number(values?.youngerSavings ?? 0),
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
                                values?.elderMarriageExpense ?? 0
                            ),
                            yearsOfInvestment:
                                Number(values?.elderMarriageAge ?? 0) -
                                Number(values?.elderAge ?? 0),
                            currentSavings: Number(values?.elderSavings ?? 0),
                        })
                    }
                    if (Number(values?.count) === 2) {
                        const fundsForElderChild = calculateInvestment({
                            goalAmount: Number(values?.elderCollegeFee ?? 0),
                            yearsOfInvestment:
                                Number(values?.elderCollegeAge ?? 0) -
                                Number(values?.elderAge ?? 0),
                            currentSavings: Number(values?.elderSavings ?? 0),
                        })
                        const fundsForOtherChild = calculateInvestment({
                            goalAmount: Number(
                                values?.youngerMarriageExpense ?? 0
                            ),
                            yearsOfInvestment:
                                Number(values?.youngerMarriageAge ?? 0) -
                                Number(values?.youngerAge ?? 0),
                            currentSavings: Number(values?.youngerSavings ?? 0),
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
                        goalAmount: Number(values?.goalAmount ?? 0),
                        yearsOfInvestment: differenceInYears(
                            new Date(values?.futureYear ?? 0),
                            new Date()
                        ),
                        currentSavings: Number(values?.investments ?? 0),
                    })
                    break
                case 'RE':
                    result = calculateInvestment({
                        goalAmount: Number(values?.annualExpenses ?? 0),
                        yearsOfInvestment:
                            Number(values?.retireAge ?? 0) -
                            Number(values?.age ?? 0),
                        currentSavings:
                            Number(values?.PFMonthly ?? 0) +
                            Number(values?.PFTillDate ?? 0) +
                            Number(values?.otherInvestments ?? 0),
                    })
                    break
                case 'DC':
                    result = calculateInvestment({
                        goalAmount: Number(values?.goalAmount ?? 0),
                        yearsOfInvestment: differenceInYears(
                            new Date(values?.futureYear ?? 0),
                            new Date()
                        ),
                        currentSavings: Number(values?.investments ?? 0),
                    })
                    break

                case 'VP':
                    result = calculateInvestment({
                        goalAmount: Number(values?.goalAmount ?? 0),
                        yearsOfInvestment: differenceInYears(
                            new Date(values?.futureYear ?? 0),
                            new Date()
                        ),
                        currentSavings: Number(values?.investments ?? 0),
                    })
                    break
                case 'WC':
                    result = calculateInvestment({
                        goalAmount: Number(values?.goalAmount ?? 0),
                        yearsOfInvestment: differenceInYears(
                            new Date(values?.futureYear ?? 0),
                            new Date()
                        ),
                        currentSavings: Number(values?.investments ?? 0),
                    })
                    break
                case 'SE':
                    result = calculateInvestment({
                        goalAmount: Number(values?.goalAmount ?? 0),
                        yearsOfInvestment: Number(values?.timeToGoal ?? 0),
                        currentSavings: Number(values?.investments ?? 0),
                    })
                    break
                case 'CG':
                    result = calculateInvestment({
                        goalAmount: Number(values?.goalAmount ?? 0),
                        yearsOfInvestment: Number(values?.timeToGoal ?? 0),
                        currentSavings: Number(values?.investments ?? 0),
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
            {}
        )

        setGoalsCalculatedResult(finalCalculation)
    }, [form, goalsWithValues])

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep: handleStepChange,
            selectedLifeStage,
            setSelectedLifeStage,
            selectedGoalValues,
            setSelectedGoalValues,
            skippedGoals,
            setSkippedGoals,
            calculateInvestmentForGoals,
            goalsCalculatedResult,
            selectedRiskProfile,
            setSelectedRiskProfile,
            isReadyToInitiate,
            setIsReadyToInitiate,
            clientGoalsData,
            setClientGoalsData,
            handleDeleteGoal,
        }),
        [
            activeStep,
            handleStepChange,
            selectedLifeStage,
            selectedGoalValues,
            skippedGoals,
            calculateInvestmentForGoals,
            goalsCalculatedResult,
            selectedRiskProfile,
            isReadyToInitiate,
            clientGoalsData,
            handleDeleteGoal,
        ]
    )
    return (
        <GoalsContext.Provider value={value}>
            <FormProvider {...form}>
                <Outlet />
            </FormProvider>
        </GoalsContext.Provider>
    )
}
