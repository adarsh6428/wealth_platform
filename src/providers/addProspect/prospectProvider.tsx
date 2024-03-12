import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { ILead } from 'src/modules/Sell'
import { Nullable } from 'src/utilities'
import { ProspectClientContext } from './context'

export const ProspectProvider: React.FC = () => {
    const [leadData, setLeadData] = useState<Nullable<ILead>>(null)

    const value = useMemo(
        () => ({
            leadData,
            setLeadData,
        }),
        [leadData]
    )
    return (
        <ProspectClientContext.Provider value={value}>
            <Outlet />
        </ProspectClientContext.Provider>
    )
}
