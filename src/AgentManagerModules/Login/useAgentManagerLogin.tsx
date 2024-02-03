import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAgentManagerContext } from 'src/providers/agentManager'
import { useAgentManagerAuth } from 'src/providers/authAgentManager'
import { yup } from 'src/utilities'

export const useAgentManagerLogin = () => {
    const navigate = useNavigate()
    const [otp, setOtp] = useState<string>('')
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const { agentManagerDetailAPI, setAgentManagerDetailAPI } =
        useAgentManagerContext()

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

    const { sendAgentOTP, verifyAgentOtp } = useAgentManagerAuth()

    const onFormSubmit = agentManagerLoginForm.handleSubmit((data) => {
        if (isOtpSent) {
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
        } else {
            sendAgentOTP?.mutate(
                {
                    userId: data.userId ?? '',
                    password: data.password ?? '',
                    loginUserType: data.loginUserType ?? '',
                },
                {
                    onSuccess: (res) => {
                        setIsOtpSent(true)
                        setAgentManagerDetailAPI(res.data.response)
                    },
                }
            )
        }
    })

    return {
        agentManagerLoginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
        agentManagerDetailAPI,
    }
}
