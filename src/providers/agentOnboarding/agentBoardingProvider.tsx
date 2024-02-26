import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { IagentDetails } from 'src/utilities'
import { AgentBoardingContext } from '.'

export const AgentOnboardingProvider = () => {
    const [agentDetailAPI, setAgentDetailAPI] = useState<IagentDetails>()

    const value = useMemo(
        () => ({ agentDetailAPI, setAgentDetailAPI }),
        [agentDetailAPI, setAgentDetailAPI]
    )

    return (
        <AgentBoardingContext.Provider value={value}>
            <Outlet />
        </AgentBoardingContext.Provider>
    )
}
