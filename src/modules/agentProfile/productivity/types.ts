import { Nullable } from 'src/utilities'

export interface ITopPerformingAgentData {
    agentPerformances: ITopPerformingAgent[]
    totalAgents: number
}
export interface ITopPerformingAgent {
    id: number
    agentid: string
    calculationdate: string
    ratingcriteria: string
    score: number
    isdeleted: boolean
    month: number
    agentname: string
    rank: number
}

export interface IAgentPerformanceData {
    agentPerformances: IAgentPerformance[]
    totalAgents: number
}

export interface IAgentPerformance {
    id: number
    agentid: string
    calculationdate: Date
    ratingcriteria: string
    score: Nullable<number>
    isdeleted: boolean
    month: number
    category: string
    agentname: string
    totalcompleted: Nullable<number>
    totaltarget: Nullable<number>
    rank: Nullable<number>
}
