import { useMutation } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'

export interface IEmailMobilePayloadType {
    userId: string
    email?: string
    mobileNumber?: string
}

export interface IVerifyPayload {
    messageId: string
    otp: string
}

export interface IUserDetailsOtpUpdate {
    refId: string
    mobileNumber: string
    emailid: string
    userid: string
    expiryTimer: string
}

export const useEditEmailPhoneDialog = () => {
    const requestMobileEmailChange = useMutation(
        (values: IEmailMobilePayloadType) =>
            authAxios.post(getApiUrl('updateEmailOrMobileNumber'), values)
    )

    const emailOrMobileChangeVerifyOtp = useMutation((values: IVerifyPayload) =>
        authAxios.post(getApiUrl('emailOrMobileVerifyOtp'), values)
    )

    return {
        requestMobileEmailChange,
        emailOrMobileChangeVerifyOtp,
    }
}
