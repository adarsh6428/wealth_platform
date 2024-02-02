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
}

export interface IVerifyAgentOTP {
    otp: string
    refId: string
    otpScreen: string
    userId: string
}
