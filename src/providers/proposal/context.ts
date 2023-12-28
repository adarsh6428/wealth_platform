import { createContext, useContext } from 'react'
import { LabelWithValue } from 'src/utilities'
import { ILocalPForm, IPForm, IPValue } from './types'

export interface IProposalContext {
    setActiveStep: React.Dispatch<React.SetStateAction<number>>
    activeStep: number
    stepGroups?: LabelWithValue<number>[]
    groupAndRepeaterByPage?: Record<string, IPForm[]>
    pages?: IPForm[]
    fieldsByParentId?: Record<string, ILocalPForm[]>
    pValueByControlId?: Record<string, IPValue[]>
    pFormDefaultValues?: Record<string, string | number>
}

const initialProposal: IProposalContext = {
    setActiveStep: () => {},
    activeStep: 1,
}

export const ProposalContext = createContext<IProposalContext>(initialProposal)
export const useProposalContext = () => useContext(ProposalContext)
