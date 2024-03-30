import { SetStateAction } from 'react'
import { IDocFormat } from 'src/modules/Home'
import { IAgentInfo } from 'src/providers/addAgent'
import { IActivityDetails, IMessageLogs, Nullable } from '.'

export interface IActivityDrawerProps {
    activityDrawerOpen: boolean
    handleActivityDrawer: () => void
    isActivityOpenSection: 'agent' | 'client' | 'activity'
    handleIsActivityOpen: (val: 'agent' | 'client' | 'activity') => void
}

export interface IDueTasksProps {
    taskOpen: number
    totalTasks: number
}

export interface ISecondaryComment {
    isOpen: boolean
    handleOpenClose: React.Dispatch<SetStateAction<boolean>>
    messageLogs: IMessageLogs[]
    activity?: Nullable<IActivityDetails>
    handleRequestforClosureSchedule: (payload: {
        remark: string
        stages: string
        date: string | null
        status: 'APPROVED' | 'DENIED'
    }) => void
    AgentData: Nullable<IAgentInfo>
}

export interface IReschedulingClosureDialog {
    currentDialogStatus: 'APPROVED' | 'DENIED'
    activeDialog: 'REQUEST_CLOSED' | 'REQUEST_RESCHEDULE'
    isDialogOpen: boolean
    setIsDialogOpen: React.Dispatch<SetStateAction<boolean>>
    handleRequestforClosureSchedule: (payload: {
        remark: string
        stages: string
        date: string | null
        status: 'APPROVED' | 'DENIED'
    }) => void
}

export interface IuseActivityComment {
    activity?: IActivityDetails
    setIsAddCommentOpen: React.Dispatch<SetStateAction<boolean>>
    docs: Nullable<IDocFormat[]>
    setDocs: React.Dispatch<SetStateAction<Nullable<IDocFormat[]>>>
    activeComment: string
    setActiveComment: React.Dispatch<SetStateAction<string>>
}
