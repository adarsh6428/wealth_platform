import { createContext, useContext } from 'react'
import { LabelWithValue } from 'src/utilities'
import {
    BulkChangeActionProps,
    ILocalPForm,
    ILocalPValue,
    IPForm,
} from './types'

export interface IProposalContext {
    setActiveStep: React.Dispatch<React.SetStateAction<number>>
    activeStep: number
    stepGroups?: LabelWithValue<number>[]
    groupAndRepeaterByPage?: Record<string, IPForm[]>
    pages?: IPForm[]
    fieldsByParentId?: Record<string, ILocalPForm[]>
    pValueByControlId?: Record<string, ILocalPValue[]>
    pFormDefaultValues?: Record<string, string | number>
    handleBulkChangeAction: ({
        fieldIds,
    }: BulkChangeActionProps) => Promise<void>
    onPartialSaveForm: () => void
}

const initialProposal: IProposalContext = {
    setActiveStep: () => {},
    activeStep: 1,
    handleBulkChangeAction: async () => {},
    onPartialSaveForm: () => {},
}

export const ProposalContext = createContext<IProposalContext>(initialProposal)
export const useProposalContext = () => useContext(ProposalContext)
