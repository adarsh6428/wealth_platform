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
            verifyAgentOtp?.mutate(otp, {
                onSuccess: (res) => {
                    if (res.data.response === 'Verified') {
                        navigate(`/agent-manager`)
                    }
                },
            })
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

    // const onFormSubmit = agentManagerLoginForm.handleSubmit((data) => {
    //     if (isOtpSent) {
    //         verifyAgentOtp.mutate()
    //     } else {
    //         useSaveAgentUserData.mutate({
    //             userId: data.userId ?? '',
    //             password: data.password ?? '',
    //             loginUserType: data.loginUserType ?? '',
    //         })
    //     }
    // })

    // const useSaveAgentUserData = useMutation(
    //     ['getAgentOnboardLogin'],
    //     (values: ILoginAgentData) =>
    //         authAxios.post(getApiUrl('getAgentOnboardLogin'), values),
    //     {
    //         onSuccess: (data) => {
    //             setIsOtpSent(true)
    //             setAgentManagerDetailAPI(data.data.response)
    //         },
    //         onError: (error: AxiosError) => {
    //             console.log(error)
    //         },
    //     }
    // )

    // const verifyAgentOtp = useMutation(
    //     ['getOTPvalidation'],
    //     (): Promise<AxiosResponse> =>
    //         authAxios.get(
    //             getApiUrl('getOTPvalidation', {
    //                 otp,
    //                 refId: agentManagerDetailAPI?.refId ?? '',
    //                 otpScreen: 'AGMT',
    //             })
    //         ),
    //     {
    //         onSuccess: (data) => {
    //             if (data.data.response === 'Verified') {
    //                 navigate(`/agent-manager`)
    //             }
    //         },
    //         onError: (error: AxiosError) => {
    //             console.log(error)
    //         },
    //     }
    // )

    return {
        agentManagerLoginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
        agentManagerDetailAPI,
    }
}
