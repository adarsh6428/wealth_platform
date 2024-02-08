import { createContext, useContext } from 'react'
import { IagentDetails } from 'src/utilities'

interface IAgentContext {
    agentDetails?: IagentDetails
    setAgentDetails: React.Dispatch<
        React.SetStateAction<IagentDetails | undefined>
    >
}

export const AgentContext = createContext<IAgentContext>({
    setAgentDetails: () => {},
})

export const useAgentContext = () => useContext(AgentContext)
