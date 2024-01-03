import { createContext, useContext } from 'react'

export interface IuseAgentLoginAPIData {
    mobilenumber: string
    refId: string
    userid: string
}

interface IAgentBoarding {
    agentManagerDetailAPI?: IuseAgentLoginAPIData
    setAgentManagerDetailAPI: React.Dispatch<
        React.SetStateAction<IuseAgentLoginAPIData | undefined>
    >
}

export const AgentManagerContext = createContext<IAgentBoarding>({
    setAgentManagerDetailAPI: () => {},
})

export const useAgentManagerContext = () => useContext(AgentManagerContext)
