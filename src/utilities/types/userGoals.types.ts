import { GoalsSchema } from 'src/modules/goalsV2/goals.constants'

export interface Goal {
    goalId: keyof typeof GoalsSchema
    goalName: string
    isSkipped: boolean
    input: string
    output: string
    totalRequirement: number
    existingFund: number
    currentGoalValue: number
    futureGoalValue: number
    newInvestmentValue: number
    timeToAccomplish: number
    pendingGap: number
    percentCompletion: number
    originalGap: number
    custGoalId?: number
}

export interface GoalCalculationOutput {
    targetAmount: number
    totalAmountWithInflation: number
    monthlyInvestment: number
    yearsOfInvestment: number
    currentSavings: number
    goalAmount: number
}

export interface IParsedGoal extends Omit<Goal, 'input' | 'output'> {
    input: Record<string, string | number>
    output: GoalCalculationOutput
}

export interface IParsedClientGoals extends Omit<IClientGoals, 'goalsDetails'> {
    goalsDetails: IParsedGoal[]
}

export interface IClientGoals {
    customerId: string
    // lifeStageID: string
    // riskProfile: string
    addedBy: string
    goalsDetails: Goal[]
}
export interface IPostGoals extends Omit<IClientGoals, 'goalsDetails'> {
    goals: Goal[]
}
/**
 * @deprecated use IParsedClientGoals instead
 */
export interface IClientGoalsOld {
    customerId: string
    lifeStageID: string
    riskProfile: string
    addedBy: string
    goalsDetails: Goal[]
}

/**
 * @deprecated use IPostGoals instead
 */
export interface IPostGoalsOld extends Omit<IClientGoalsOld, 'goalsDetails'> {
    goals: Goal[]
}
