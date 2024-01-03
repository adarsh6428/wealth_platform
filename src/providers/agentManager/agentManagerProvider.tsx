import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { IuseAgentLoginAPIData } from 'src/AgentManagerModules'
import { AgentManagerContext } from '.'

export const AgentManagerProvider = () => {
    const [agentManagerDetailAPI, setAgentManagerDetailAPI] =
        useState<IuseAgentLoginAPIData>()

    const value = useMemo(
        () => ({ agentManagerDetailAPI, setAgentManagerDetailAPI }),
        [agentManagerDetailAPI, setAgentManagerDetailAPI]
    )

    return (
        <AgentManagerContext.Provider value={value}>
            <Outlet />
        </AgentManagerContext.Provider>
    )
}
