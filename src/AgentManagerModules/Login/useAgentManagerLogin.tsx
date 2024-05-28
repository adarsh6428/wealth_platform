import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAgentManagerAuth, useAgentManagerContext } from 'src/providers'
import { yup } from 'src/utilities'

export const useAgentManagerLogin = () => {
    const navigate = useNavigate()
    const [otp, setOtp] = useState<string>('')
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const { agentManagerDetailAPI, setAgentManagerDetailAPI } =
        useAgentManagerContext()

    const { sendAgentOTP, verifyAgentOtp } = useAgentManagerAuth()

    const agentManagerLoginForm = useForm({
        defaultValues: {
            userId: '',
            password: '',
            loginUserType: 'AGMT',
        },
        resolver: yupResolver(
            yup.object({
                userId: yup
                    .string()
                    .required('Username / Email address is required'),
                password: yup.string().required('Password is required'),
                loginUserType: yup.string(),
            })
        ),
    })

    const onFormSubmit = agentManagerLoginForm.handleSubmit((data) => {
        sendAgentOTP?.mutate(
            {
                userId: data.userId ?? '',
                password: data.password ?? '',
                loginUserType: data.loginUserType ?? '',
            },
            {
                onSuccess: otpSuccessCallback,
            }
        )
    })

    const otpSuccessCallback = (res: AxiosResponse) => {
        if (res.data.response?.userid) {
            setIsOtpSent(true)
            setOtp('')
            setAgentManagerDetailAPI(res.data.response)
            setTimeRemaining(res.data.response.expiryTimer)
            const remainingTimeTimer = setInterval(() => {
                setTimeRemaining((prevTime) => {
                    if (prevTime - 1 === 0) {
                        clearInterval(remainingTimeTimer)
                        return 0
                    }

                    return prevTime - 1
                })
            }, 1000)
        }
    }

    const handleVerifyOtp = () => {
        verifyAgentOtp?.mutate(
            {
                otp,
                refId: agentManagerDetailAPI?.refId ?? '',
                otpScreen: 'AGMT',
                userId: agentManagerDetailAPI?.userid ?? '',
            },
            {
                onSuccess: (res) => {
                    if (res.data.statusMsg === 'Success') {
                        navigate(`/agent-manager/hiring`)
                    }
                },
            }
        )
    }

    return {
        agentManagerLoginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
        agentManagerDetailAPI,
        timeRemaining,
        handleVerifyOtp,
        sendAgentOTP,
        verifyAgentOtp,
    }
}
