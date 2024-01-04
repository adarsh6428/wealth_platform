import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { IagentDetails } from 'src/utilities'
import { UserLoginContext } from '.'

export const UserLoginProvider = () => {
    const [agentDetailAPI, setAgentDetailAPI] = useState<IagentDetails>()

    const value = useMemo(
        () => ({ agentDetailAPI, setAgentDetailAPI }),
        [agentDetailAPI, setAgentDetailAPI]
    )

    return (
        <UserLoginContext.Provider value={value}>
            <Outlet />
        </UserLoginContext.Provider>
    )
}
