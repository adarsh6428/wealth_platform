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

export interface IClientGoals {
    customerId: string
    lifeStageID: string
    riskProfile: string
    addedBy: string
    goalsDetails: Goal[]
}
