import { Nullable } from '.'

export const EActivityPriority = {
    NEW_LEADS_ASSIGNED: 'HIGH',
    PITCH_PRODUCT: 'HIGH',
    RETAKE_FNA_GOAL: 'MEDIUM',
    COLLECT_PAYMENT: 'HIGH',
    COLLECT_FAILED_PAYMENT: 'HIGH',
    CLIENT_REGISTRATION_FAILED: 'HIGH',
    REGISTER_MANDATE: 'HIGH',
    MANDATE_REGISTRATION_FAILED: 'HIGH',
    MUTUAL_FUND_TRANSACTION_FAILED: 'HIGH',
    UPSELL_CROSS_SELL: 'HIGH',
    COMPLETE_APPLICATION: 'HIGH',
    RENEWAL_PAYMENT_COLLECTION: 'HIGH',
    RENEWAL_PAYMENT_NOTICE: 'MEDIUM',
    BIRTHDAY_GREETINGS: 'MEDIUM',
    ANNIVERSARY_WISHESH: 'MEDIUM',
    MARRIAGE_WISHESH: 'LOW',
    GENERAL_CATCH_UP: 'MEDIUM',
    REGULATORY_TRAINING: 'HIGH',
    CERTIFICATION_RENEWAL: 'HIGH',
    PRODUCT_TRAINING: 'MEDIUM',
    SKILL_DEVELOPMENT: 'MEDIUM',
    ADDITIONAL_INVESTMENT: 'HIGH',
    NFO: 'MEDIUM',
    APPROVE_MF_TRADE: 'HIGH',
    RENEWAL_OF_SIP: 'HIGH',
    COMPLETE_FNA_GOAL: 'MEDIUM',
    MEETING: 'HIGH',
    MANDATE_APPROVAL_FAILED: 'HIGH',
} as const

export interface IActivityDetails {
    id: string
    activityName: string
    uniqueID: string
    startDate: string
    endDate: Nullable<string>
    closedDate: string
    taskHeading: string
    taskSubHeading: string
    taskDescription: string
    remarks: Nullable<string>
    status: string
    redirectionURL: Nullable<string>
    assignedTo: string
    assignedBy: string
    createdon: string
    createdby: string
    updatedon: Nullable<string>
    updatedby: Nullable<string>
    otherKeyID: Nullable<string>
}

interface ActionItem {
    label: string
    action: () => void
}

export interface TakeActionMasters {
    NEW_LEADS_ASSIGNED: ActionItem[]
    PITCH_PRODUCT: ActionItem[]
    RETAKE_FNA_GOAL: ActionItem[]
    COLLECT_PAYMENT: ActionItem[]
    COLLECT_FAILED_PAYMENT: ActionItem[]
    CLIENT_REGISTRATION_FAILED: ActionItem[]
    REGISTER_MANDATE: ActionItem[]
    MANDATE_REGISTRATION_FAILED: ActionItem[]
    MUTUAL_FUND_TRANSACTION_FAILED: ActionItem[]
    UPSELL_CROSS_SELL: ActionItem[]
    COMPLETE_APPLICATION: ActionItem[]
    RENEWAL_PAYMENT_COLLECTION: ActionItem[]
    RENEWAL_PAYMENT_NOTICE: ActionItem[]
    BIRTHDAY_GREETINGS: ActionItem[]
    ANNIVERSARY_WISHESH: ActionItem[]
    MARRIAGE_WISHESH: ActionItem[]
    GENERAL_CATCH_UP: ActionItem[]
    REGULATORY_TRAINING: ActionItem[]
    CERTIFICATION_RENEWAL: ActionItem[]
    PRODUCT_TRAINING: ActionItem[]
    SKILL_DEVELOPMENT: ActionItem[]
    ADDITIONAL_INVESTMENT: ActionItem[]
    NFO: ActionItem[]
    APPROVE_MF_TRADE: ActionItem[]
    RENEWAL_OF_SIP: ActionItem[]
    COMPLETE_FNA_GOAL: ActionItem[]
    MEETING: ActionItem[]
    MANDATE_APPROVAL_FAILED: ActionItem[]
}

export interface IQuickLinksData {
    customerId: string
    fullName: string
    dob: string
    gender: string
    city: null
    mobile: string
    email: string
    marritalstatus: string
    smokingstatus: boolean
    lastInteracted: Nullable<string>
    planName: Nullable<string>
    category: Nullable<string>
    status: Nullable<string>
    tag: Nullable<string>
    createdOn: string
    addedby: string
    panNo: string
    fnacompleted: '0' | '1'
    goalcompleted: '0' | '1'
    assignedbyname: Nullable<string>
    cartid: Nullable<number>
}

export interface IQuickLinks {
    label: string
    count: number
    data: Nullable<IQuickLinksData[]>
    isFetching: boolean
    redirectTo: string
}

interface ICommentDoc {
    docfile: string
    docname: string
    contentyype: Nullable<string>
    id?: string
}
export interface IComments {
    comments: string
    activityScheduleId: string
    createdBy: string
    createdOn: string
    updatedon: string
    id: string
    lstdocument?: ICommentDoc[]
}

export interface IPostComment {
    id?: string
    comments: string
    activityScheduleId: string
    createdBy: string
    lstdocument?: ICommentDoc[]
}

export interface IMessageLogs {
    id: string
    activityScheduleId: string
    nextActivityDate: string | null
    remark: string
    stages: string
    status: string
    createdBy: string
    createdon: string
    isdeleted: boolean
}
