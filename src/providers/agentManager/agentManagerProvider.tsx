import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { AgentManagerContext, IuseAgentLoginAPIData } from '.'

export const AgentManagerProvider = () => {
    const [agentManagerDetailAPI, setAgentManagerDetailAPI] =
        useState<IuseAgentLoginAPIData>()
    const [activityShow, setActivityShow] = useState<string>('by Activity Type')

    const value = useMemo(
        () => ({
            agentManagerDetailAPI,
            setAgentManagerDetailAPI,
            activityShow,
            setActivityShow,
        }),
        [activityShow, agentManagerDetailAPI]
    )

    return (
        <AgentManagerContext.Provider value={value}>
            <Outlet />
        </AgentManagerContext.Provider>
    )
}
