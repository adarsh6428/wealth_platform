import { createContext, useContext } from 'react'
import { IagentDetails } from 'src/utilities'

interface IAgentContext {
    agentDetails?: IagentDetails
    isUserLearning: boolean
}

export const AgentContext = createContext<IAgentContext>({
    isUserLearning: true,
})

export const useAgentContext = () => useContext(AgentContext)
