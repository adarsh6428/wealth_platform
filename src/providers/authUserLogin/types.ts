import { ITokenDetails } from 'src/utilities'

export interface ILoginUserData {
    mobileNumber: string
    loginUserType: string
}

export interface IUserLoginAPIData {
    mobilenumber: string
    refId: string
    userid: string
    tokenDetails: ITokenDetails
}
