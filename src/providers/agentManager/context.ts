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
    activityShow: string
    setActivityShow: React.Dispatch<React.SetStateAction<string>>
}

export const AgentManagerContext = createContext<IAgentBoarding>({
    setAgentManagerDetailAPI: () => {},
    activityShow: 'by Activity Type',
    setActivityShow: () => {},
})

export const useAgentManagerContext = () => useContext(AgentManagerContext)
