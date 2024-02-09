import { createContext, useContext } from 'react'
import { IagentDetails } from 'src/utilities'

interface IAgentContext {
    agentDetails?: IagentDetails
    setAgentDetails: React.Dispatch<
        React.SetStateAction<IagentDetails | undefined>
    >
    isUserLearning: boolean
}

export const AgentContext = createContext<IAgentContext>({
    setAgentDetails: () => {},
    isUserLearning: true,
})

export const useAgentContext = () => useContext(AgentContext)
