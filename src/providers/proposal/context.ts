import { createContext, useContext } from 'react'
import { IDocDetail, LabelWithValue } from 'src/utilities'
import {
    BulkChangeActionProps,
    ILocalPForm,
    ILocalPValue,
    IPForm,
} from './types'

export interface IProposalContext {
    setActiveStepGroup: React.Dispatch<React.SetStateAction<number>>
    activeStepGroup: number
    stepGroups?: LabelWithValue<number>[]
    groupAndRepeaterByPage?: Record<string, IPForm[]>
    pages?: IPForm[]
    fieldsByParentId?: Record<string, ILocalPForm[]>
    pValueOptionsByControlId?: Record<string, ILocalPValue[]>
    pFormDefaultValues?: Record<string, string | number>
    controlsInfoByControlId?: Record<string, IPForm>
    handleBulkChangeAction: ({
        fieldIds,
    }: BulkChangeActionProps) => Promise<void>
    onPartialSaveForm: ({
        activeStepGroup,
    }: {
        activeStepGroup: number
    }) => void
    isSaveFormLoading: boolean
    handleToggleExpand?: (controlId: string, toggle?: boolean) => void
    isExpanded: Record<string, boolean>
    setIsExpanded?: React.Dispatch<
        React.SetStateAction<Record<string, boolean>>
    >
    currentStepGroupPagesSorted: IPForm[]
    activeStepIndex: number
    setActiveStepIndex: React.Dispatch<React.SetStateAction<number>>
    changeStep: (direction: 'prev' | 'next') => void
    allPFControls?: IPForm[]
    uploadedDocs: IDocDetail[]
}

const initialProposal: IProposalContext = {
    setActiveStepGroup: () => {},
    setActiveStepIndex: () => {},
    activeStepGroup: 1,
    handleBulkChangeAction: async () => {},
    onPartialSaveForm: () => {},
    isSaveFormLoading: false,
    isExpanded: {},
    currentStepGroupPagesSorted: [],
    activeStepIndex: 0,
    changeStep: (direction) => {},
    uploadedDocs: [],
}

export const ProposalContext = createContext<IProposalContext>(initialProposal)
export const useProposalContext = () => useContext(ProposalContext)
