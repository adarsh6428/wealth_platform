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
