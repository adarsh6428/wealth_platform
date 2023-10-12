import { yupResolver } from '@hookform/resolvers/yup'
import { differenceInYears } from 'date-fns'
import React, { useCallback, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Outlet, useSearchParams } from 'react-router-dom'
import { calculateInvestment } from 'src/modules/goalsV2/goals.calculation'
import { getFormValidationSchema } from 'src/modules/goalsV2/goals.constants'
import { Nullable } from 'src/utilities'
import { EGoalSteps, GoalsContext, IGoalsContext } from './context'

export const GoalsProvider: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams()

    const activeStep = (searchParams.get('activeStep') ??
        EGoalSteps.lifeStage) as EGoalSteps
    const [selectedLifeStage, setSelectedLifeStage] =
        useState<Nullable<string>>(null)

    const [selectedGoalValues, setSelectedGoalValues] = useState<
        IGoalsContext['selectedGoalValues']
    >([])
    const [skippedGoals, setSkippedGoals] = useState<
        IGoalsContext['skippedGoals']
    >([])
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
                case 'DW':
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

    const handleStepChange: IGoalsContext['setActiveStep'] = useCallback(
        (step) => {
            setSearchParams({ activeStep: step })
        },
        [setSearchParams]
    )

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
