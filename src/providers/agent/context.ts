import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'
import { IagentDetails, Nullable } from 'src/utilities'

interface IAgentContext {
    agentDetails: Nullable<IagentDetails>
    isUserLearning: boolean
    agentProfilePhoto?: string
    getAgentDetails: UseQueryResult<AxiosResponse | null, unknown>
}

export const AgentContext = createContext<IAgentContext>({
    isUserLearning: true,
    agentDetails: null,
    getAgentDetails: {} as UseQueryResult<AxiosResponse | null, unknown>,
})

export const useAgentContext = () => useContext(AgentContext)
