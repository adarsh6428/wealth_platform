import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { IUserLoginAPIData, useLoginAuth } from 'src/providers'
import { indianPhoneNumberRegex, yup } from 'src/utilities'

export interface ILoginForm {
    mobileNumber: string
    loginUserType: string
}

export const useLogin = () => {
    const navigate = useNavigate()
    const [otp, setOtp] = useState<string>('')
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const [timeRemaining, setTimeRemaining] = useState(0)

    const [loginApiResp, setLoginApiResp] = useState<IUserLoginAPIData | null>(
        null
    )
    const { sendAgentOTP, verifyAgentOtp } = useLoginAuth()

    const loginForm = useForm({
        defaultValues: {
            mobileNumber: '',
            loginUserType: 'APP',
        },
        resolver: yupResolver(
            yup.object({
                mobileNumber: yup
                    .string()
                    .required()
                    .matches(
                        indianPhoneNumberRegex,
                        'Phone number is not valid'
                    ),
                loginUserType: yup.string(),
            })
        ),
    })
    const otpSuccessCallback = (res: AxiosResponse) => {
        if (res.data.response?.userid) {
            setIsOtpSent(true)
            setTimeRemaining(30)
            const remainingTimeTimer = setInterval(() => {
                setTimeRemaining((prevTime) => {
                    if (prevTime - 1 === 0) {
                        clearInterval(remainingTimeTimer)
                        return 0
                    }

                    return prevTime - 1
                })
            }, 1000)
            setLoginApiResp(res.data.response)
        }
    }
    const resendOtp = () => {
        sendAgentOTP?.mutate(
            {
                mobileNumber: loginForm.watch('mobileNumber') ?? '',
                loginUserType: loginForm.watch('loginUserType') ?? '',
            },
            {
                onSuccess: otpSuccessCallback,
            }
        )
    }
    const onFormSubmit = loginForm.handleSubmit((data) => {
        if (isOtpSent) {
            verifyAgentOtp?.mutate(otp, {
                onSuccess: (res) => {
                    if (res.data.response === 'Verified') {
                        navigate('/')
                        // if u want show userID in url ${loginApiResp?.userid}
                    }
                },
            })
        } else {
            sendAgentOTP?.mutate(
                {
                    mobileNumber: data.mobileNumber ?? '',
                    loginUserType: data.loginUserType ?? '',
                },
                {
                    onSuccess: otpSuccessCallback,
                }
            )
        }
    })

    return {
        loginForm,
        onFormSubmit,
        otp,
        isOtpSent,
        setOtp,
        sendAgentOTP,
        verifyAgentOtp,
        resendOtp,
        timeRemaining,
        setTimeRemaining,
    }
}
