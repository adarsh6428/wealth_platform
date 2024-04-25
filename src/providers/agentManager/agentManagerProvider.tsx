import { useMemo, useState } from 'react'
import { Outlet, useSearchParams } from 'react-router-dom'
import { AgentManagerContext, IuseAgentLoginAPIData } from '.'

export const AgentManagerProvider = () => {
    const [searchParams] = useSearchParams()

    const [agentManagerDetailAPI, setAgentManagerDetailAPI] =
        useState<IuseAgentLoginAPIData>()
    const [activityShow, setActivityShow] = useState<string>(
        searchParams.get('activityList') ?? 'All Activities'
    )
    const [selectedActivityName, setSelectedActivityName] = useState<string>('')
    const [reporteeAgentActive, setReporteeAgentActive] = useState<string>('')

    const value = useMemo(
        () => ({
            agentManagerDetailAPI,
            setAgentManagerDetailAPI,
            activityShow,
            setActivityShow,
            selectedActivityName,
            setSelectedActivityName,
            reporteeAgentActive,
            setReporteeAgentActive,
        }),
        [
            activityShow,
            agentManagerDetailAPI,
            reporteeAgentActive,
            selectedActivityName,
        ]
    )

    return (
        <AgentManagerContext.Provider value={value}>
            <Outlet />
        </AgentManagerContext.Provider>
    )
}
