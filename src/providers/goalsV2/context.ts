import { createContext, useContext } from 'react'
import { GoalsSchema } from 'src/modules/goalsV2/goals.constants'
import { IClientGoalsOld, Nullable } from 'src/utilities'

export enum EGoalSteps {
    lifeStage = 'Life Stage',
    goalSelection = 'Goal Selection',
    goalDetails = 'Goal Details',
    riskProfile = 'Risk Profile',
}
export interface IGoalsContext {
    clientGoalsData: IClientGoalsOld
    setClientGoalsData: React.Dispatch<React.SetStateAction<IClientGoalsOld>>
    activeStep: EGoalSteps
    setActiveStep: (step: EGoalSteps) => void
    selectedLifeStage: Nullable<string>
    setSelectedLifeStage: React.Dispatch<React.SetStateAction<Nullable<string>>>
    selectedGoalValues: Array<keyof typeof GoalsSchema>
    setSelectedGoalValues: React.Dispatch<
        React.SetStateAction<Array<keyof typeof GoalsSchema>>
    >
    skippedGoals: Array<keyof typeof GoalsSchema>
    setSkippedGoals: React.Dispatch<
        React.SetStateAction<Array<keyof typeof GoalsSchema>>
    >
    calculateInvestmentForGoals: () => void
    goalsCalculatedResult: Nullable<
        Partial<
            Record<
                'DH' | 'CE' | 'RE' | 'DC' | 'VP' | 'CM' | 'WC' | 'SE' | 'CG',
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
    selectedRiskProfile?: string
    setSelectedRiskProfile: React.Dispatch<
        React.SetStateAction<string | undefined>
    >
    isReadyToInitiate: boolean
    setIsReadyToInitiate: React.Dispatch<React.SetStateAction<boolean>>
    handleDeleteGoal: () => void
}
const initialGoalsContext: IGoalsContext = {
    activeStep: EGoalSteps.lifeStage,
    setActiveStep: () => {},
    selectedLifeStage: null,
    setSelectedLifeStage: () => {},
    selectedGoalValues: [],
    setSelectedGoalValues: () => {},
    skippedGoals: [],
    setSkippedGoals: () => {},
    calculateInvestmentForGoals: () => {},
    goalsCalculatedResult: null,
    selectedRiskProfile: undefined,
    setSelectedRiskProfile: () => {},
    isReadyToInitiate: false,
    setIsReadyToInitiate: () => {},
    clientGoalsData: {
        customerId: '',
        lifeStageID: '',
        riskProfile: '',
        addedBy: '',
        goalsDetails: [],
    },
    setClientGoalsData: () => {},
    handleDeleteGoal: () => {},
}
export const GoalsContext = createContext<IGoalsContext>(initialGoalsContext)
export const useGoalsContext = () => useContext(GoalsContext)
