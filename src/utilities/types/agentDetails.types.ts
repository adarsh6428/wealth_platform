import { Nullable } from '.'

export interface IagentDetails {
    userId: string
    firstName: string
    lastName: string
    isnamematchwithkyc: boolean
    ismobilematchwithkyc: boolean
    mobileNumber: string
    emailId: string
    irdaCertificateCode: null | string
    panNumber: string
    source: string
    pswdexpireson: null | string
    mpin: null | string
    deviceid: null | string
    version: null | string
    platform: null | string
    password: string
    lastlogouttime: null | string
    lastlogintime: null | string
    islogin: null | boolean
    createdon: string
    createdby: null | string
    updatedon: null | string
    updatedby: null | string
    activesessionid: null | string
    stagecode: string
    statuscode: string
    aadharNo: null | string
    dob: string
    gender: string
    description: null | string
    userPlatFormRole: string
    userRole: string
    stageName: string
    confidenceScore: string
    iskyc: boolean
    iscommunicationaddsame: null | boolean
    education: string
    bureauscore: null | string
    roleName: string
    arn: null | string
    euin: null | string
    panstatus: string
    issuedate: null | string
    aadharlinked: boolean
    aadharmatch: boolean
    userAddresses: UserAddress[]
    userBankdetails: UserBankDetail[]
    userDocs: UserDoc[]
    userPsychometric: UserPsychometric[]
}

export interface UserPsychometric {
    id: number
    category: string
    scorevalue: string
    userid: string
    addeddate: null | string
}

export interface UserAddress {
    userAddressId: number
    userId: string
    addressType: string
    addressline1: string
    addressline2: string
    addressline3: string
    addressline4: string
    addressline5: string
    cityname: string
    statename: string
    countryname: string
    pincode: string
    status?: boolean
    addedOn: string
    updatedOn: null | string
}

export interface UserBankDetail {
    bankdetailsId: number
    userId: string
    bankname: string
    bankaccountno: string
    accHoldername: string
    ifscCode: string
    accType: string
    micrCode: string
    branchCode: string
    status: string
    isprimary: boolean
    isdeleted: boolean
    addedOn: string
    updatedOn: string
    deletedOn?: null | string
    branchAddress: string
    branchPin: string
    branchCountry: string
    branchState: string
    branchCity: string
    branchEmail: string
    preferredCommunicationmode: string
}

export interface UserDoc {
    id: string
    userDocId: number
    userId: string
    shortname: string
    docName: string
    type: string
    label?: null | string
    isocrchecked?: null | string
    persontype?: null | string
    extension?: null | string
    docpath: string
    addeddate: string
}

export interface IDocs {
    userDocId?: number
    userId?: string
    shortname?: string
    docName?: string
    type?: string[]
    label?: string
    isocrchecked?: boolean
    persontype?: Nullable<string>
    extension?: Nullable<string>
    addeddate?: string
    subTypeDisplay?: string
    customer?: Nullable<string>

    id?: number
    subtypedisplay?: string
    subtypevalue?: string
    journeyapplicable?: string
    docpath?: string
}

export type TBeltName =
    | 'White-Belt'
    | 'Black-Belt'
    | 'Green-Belt'
    | 'Yellow-Belt'

interface IAgentPerformanceParameter {
    agentID: string
    parametername: string
    totalTarget: number
    totalCompleted: number
    score: number
    total: number
}

interface IProfilePerformanceRes {
    performanceType: TBeltName
    performanceValue: string
    totalEarning: string
    longestSalesStreak: string
    longestSalesStartDate: string
    longestSalesEndDate: string
}

export interface IMasterProfilePerformance {
    beltCalculations: IAgentPerformanceParameter[]
    userPerformanceDetails: IProfilePerformanceRes
}
