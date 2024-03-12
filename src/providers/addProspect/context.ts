import { createContext, useContext } from 'react'
import { ILead } from 'src/modules/Sell'
import { Nullable } from 'src/utilities'

export interface IProspectContext {
    leadData: Nullable<ILead>
    setLeadData: (data: ILead) => void
}

const initialProspectContext: IProspectContext = {
    leadData: null,
    setLeadData: () => {},
}

export const ProspectClientContext = createContext<IProspectContext>(
    initialProspectContext
)
export const useProspectContext = () => useContext(ProspectClientContext)
