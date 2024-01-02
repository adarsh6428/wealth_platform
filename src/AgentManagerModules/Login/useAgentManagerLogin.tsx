import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useNavigate } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { yup } from 'src/utilities'

interface ILoginAgentData {
    userId: string
    loginUserType: string
    password: string
}

export interface IuseAgentLoginAPIData {
    mobilenumber: string
    refId: string
    userid: string
}

export const useAgentManagerLogin = () => {
    const navigate = useNavigate()
    const [otp, setOtp] = useState<string>('')
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const [agentOnboardApiResp, setAgentOnboardApiResp] =
        useState<IuseAgentLoginAPIData | null>(null)
    // AgentManagerContext
    const agentManagerLoginForm = useForm({
        defaultValues: {
            userId: '',
            password: '',
            loginUserType: 'AGMT',
        },
        resolver: yupResolver(
            yup.object({
                userId: yup.string().required(),
                password: yup.string().required(),
                loginUserType: yup.string(),
            })
        ),
    })

    const onFormSubmit = agentManagerLoginForm.handleSubmit((data) => {
        if (isOtpSent) {
            verifyAgentOtp.mutate()
        } else {
            useSaveAgentUserData.mutate({
                userId: data.userId ?? '',
                password: data.password ?? '',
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
                        `/agent-manager/?userId=${agentOnboardApiResp?.userid}`
                    )
                }
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )

    return {
        agentManagerLoginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
        agentOnboardApiResp,
    }
}
