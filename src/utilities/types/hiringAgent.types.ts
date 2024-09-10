export interface HiringAgentData {
    userId: string
    firstName: string
    lastName: string
    mobileNumber: string
    emailId: string
    panNumber: string
    source: string
    roleName: string
    roleCode: string
    stageName: string
    stageCode: string
    createdon: string
    confidenceScore: string
    description: string
}

export interface IHiringAgentAPIData {
    statusCode: number
    statusMsg: string
    errorMsg: null | string
    response: {
        userData: HiringAgentData[]
    }
}

export interface RoleMasterData {
    roleId: number
    roleName: string
    levelId: number | null
    channelId: number | null
    dateUpdated: string | null
    effectiveFrom: string | null
    stoppedDate: string | null
    roletype: string
    rolecode: string
    agentPropspects: []
    channel: string | null
    level: string | null
}

export interface IRoleMasterAPIData {
    statusCode: number
    statusMsg: string
    errorMsg: string | null
    response: RoleMasterData[]
}

export interface IAgentDrawerProps {
    hiringUserDrawerOpen: boolean
    handleHiringUserDrawer: () => void
    agentDetailsId: string
    // fetchGetAgentMasterData: () => void
    isKycDetailsOpen: boolean
    handleisKycDetailsOpen: () => void
    isBankDetailsOpen: boolean
    handleIsBankDetailsOpen: () => void
}

export interface IAgentLabels {
    labelCode: string
    labelCount: number
}

export interface IAgentStatusColors {
    'New User': string
    'Approval Pending': string
    'Onboarding Started': string
    'Documentation Pending': string
}

export interface IQuestion {
    questionID: number
    questionDesc: string
    randomNumber: string
    answers: IAnswer[]
}

export interface IAnswer {
    questansid: number
    answer: string
    questionid: number
    istrue: number
    addeddate: null | Date
}

export interface ISaveAgentMasterData {
    firstName: string
    middlename: string
    lastName: string
    fullname: string
    mobileNumber: string
    emailId: string
    roleCode: string
    loggedUserID: string
    pageName?: string
    referredBy?: string
}

export interface FileData {
    name: string
    subtype: string
    file: string
    fileName: string
    userDocId: number
    isRequired: boolean
}
