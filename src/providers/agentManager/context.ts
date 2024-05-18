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
    selectedActivityName?: string
    setSelectedActivityName: React.Dispatch<React.SetStateAction<string>>
    reporteeAgentActive?: string
    setReporteeAgentActive: React.Dispatch<React.SetStateAction<string>>
}

export const AgentManagerContext = createContext<IAgentBoarding>({
    setAgentManagerDetailAPI: () => {},
    activityShow: 'All Activities',
    setActivityShow: () => {},
    setSelectedActivityName: () => {},
    setReporteeAgentActive: () => {},
})

export const useAgentManagerContext = () => useContext(AgentManagerContext)
