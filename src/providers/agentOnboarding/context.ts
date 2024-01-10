import { createContext, useContext } from 'react'
import { IagentDetails } from 'src/utilities'

interface IAgentBoarding {
    agentDetailAPI?: IagentDetails
    setAgentDetailAPI: React.Dispatch<
        React.SetStateAction<IagentDetails | undefined>
    >
}

export const AgentBoardingContext = createContext<IAgentBoarding>({
    setAgentDetailAPI: () => {},
})

export const useAgentBoardingContext = () => useContext(AgentBoardingContext)
