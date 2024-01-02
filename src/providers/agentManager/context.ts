import { createContext, useContext } from 'react'
import { IuseAgentLoginAPIData } from 'src/AgentManagerModules'

interface IAgentBoarding {
    agentManagerDetailAPI?: IuseAgentLoginAPIData
    setAgentManagerDetailAPI: React.Dispatch<
        React.SetStateAction<IuseAgentLoginAPIData | undefined>
    >
}

export const AgentManagerContext = createContext<IAgentBoarding>({
    setAgentManagerDetailAPI: () => {},
})

export const useAgentBoardingContext = () => useContext(AgentManagerContext)
