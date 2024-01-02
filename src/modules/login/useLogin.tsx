import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useNavigate } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { indianPhoneNumberRegex, yup } from 'src/utilities'

export interface ILoginForm {
    mobileNumber: string
    loginUserType: string
}

interface IuseLoginAPIData {
    mobilenumber: string
    refId: string
    userid: string
}

export const useLogin = () => {
    const navigate = useNavigate()
    const [otp, setOtp] = useState<string>('')
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const [loginApiResp, setLoginApiResp] = useState<IuseLoginAPIData | null>(
        null
    )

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

    const onFormSubmit = loginForm.handleSubmit((data) => {
        if (isOtpSent) {
            verifyLoginOtp.mutate()
        } else {
            useSaveLoginUserData.mutate({
                mobileNumber: data.mobileNumber ?? '',
                loginUserType: data.loginUserType ?? '',
            })
        }
    })

    const useSaveLoginUserData = useMutation(
        ['getAgentOnboardLogin'],
        (values: ILoginForm) =>
            authAxios.post(getApiUrl('getAgentOnboardLogin'), values),
        {
            onSuccess: (data) => {
                setIsOtpSent(true)
                setLoginApiResp(data.data.response)
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )

    const verifyLoginOtp = useMutation(
        ['getOTPvalidation'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getOTPvalidation', {
                    otp,
                    refId: loginApiResp?.refId ?? '',
                    otpScreen: 'AGNT',
                })
            ),
        {
            onSuccess: (data) => {
                if (data.data.response === 'Verified') {
                    navigate(`/`)
                }
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )
    return {
        onFormSubmit,
        loginForm,
        otp,
        isOtpSent,
        setOtp,
    }
}
