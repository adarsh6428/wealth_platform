import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useNavigate } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { indianPhoneNumberRegex, yup } from 'src/utilities'

interface ILoginAgentData {
    mobileNumber: string
    loginUserType: string
}

interface IuseAgentLoginAPIData {
    mobilenumber: string
    refId: string
    userId: string
}

export const useAgentLogin = () => {
    const navigate = useNavigate()
    const [otp, setOtp] = useState<string>('')
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const [agentOnboardApiResp, setAgentOnboardApiResp] =
        useState<IuseAgentLoginAPIData | null>(null)

    const agentLoginForm = useForm({
        defaultValues: {
            mobileNumber: '',
            loginUserType: 'AGNT',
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

    const onFormSubmit = agentLoginForm.handleSubmit((data) => {
        if (isOtpSent) {
            verifyAgentOtp.mutate()
        } else {
            useSaveAgentUserData.mutate({
                mobileNumber: data.mobileNumber ?? '',
                loginUserType: data.loginUserType ?? '',
            })
        }
    })

    const useSaveAgentUserData = useMutation(
        ['getAgentOnboardLogin'],
        (values: ILoginAgentData) =>
            authAxios.post(getApiUrl('getAgentOnboardLogin'), values),
        {
            onSuccess: (data) => {
                setIsOtpSent(true)
                setAgentOnboardApiResp(data.data.response)
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )

    const verifyAgentOtp = useMutation(
        ['getOTPvalidation'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getOTPvalidation', {
                    otp,
                    refId: agentOnboardApiResp?.refId ?? '',
                    otpScreen: 'AGNT',
                })
            ),
        {
            onSuccess: (data) => {
                if (data.data.response === 'Verified') {
                    navigate(
                        `/agent-onboarding/kyc?userId=${agentOnboardApiResp?.userId}`
                    )
                }
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )

    return {
        agentLoginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
        agentOnboardApiResp,
    }
}
