import { ITokenDetails } from 'src/utilities'

export interface ILoginAgentData {
    mobileNumber: string
    loginUserType: string
}

export interface ILoginAgentManagerData {
    userId: string
    password: string
    loginUserType: string
}

export interface IAgentLoginAPIData {
    mobilenumber: string
    refId: string
    userid: string
    tokenDetails: ITokenDetails
}

export interface IVerifyAgentOTP {
    otp: string
    refId: string
    otpScreen: string
    userId: string
    deviceId?: string
}

export interface IVerifyAgentOTPv2 {
    userMaster: UserMaster
    tokenResponse: TokenResponse
}

export interface TokenResponse {
    accessToken: string
    refreshToken: string
    expiresIn: number
}

export interface UserMaster {
    id: number
    userId: string
    firstName: string
    lastName: string
    mobileNumber: string
    emailId: string
    irdaCertificateCode: null
    panNumber: string
    source: null
    pswdexpireson: null
    mpin: null
    deviceid: null
    version: null
    platform: null
    password: null
    lastlogouttime: null
    lastlogintime: Date
    islogin: boolean
    createdon: Date
    updatedon: Date
    updatedby: null
    activesessionid: string
    stagecode: string
    statuscode: string
    aadharNo: string
    dob: Date
    gender: string
    description: null
    channelid: number
    assignedto: string
    assignedby: string
    createdby: string
    confidencescore: string
    iskyc: boolean
    iscommunicationaddsame: null
    education: string
    bureauscore: null
    arn: string
    euin: string
    isdeleted: boolean
    aadharlinked: null
    aadharmatch: null
    panstatus: null
    issuedate: null
    refreshtoken: string
    ismobilematchwithkyc: boolean
    isnamematchwithkyc: boolean
    middlename: null
    fullname: string
    isWhatsappConsent: null
}
