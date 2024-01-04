import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useAgentDetails, useUpdateAgent } from 'src/AgentManagerModules'
import {
    IAgentLoginAPIData,
    useAgentBoardingContext,
    useAgentOnboardAuth,
} from 'src/providers'
import { indianPhoneNumberRegex, yup } from 'src/utilities'

export const useAgentLogin = () => {
    const navigate = useNavigate()
    const [otp, setOtp] = useState<string>('')
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const [agentOnboardApiResp, setAgentOnboardApiResp] =
        useState<IAgentLoginAPIData | null>(null)

    const { sendAgentOTP, verifyAgentOtp } = useAgentOnboardAuth()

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

    const { setSearchText } = useAgentDetails()
    const { updateAgentDetail } = useUpdateAgent()
    const { agentDetailAPI } = useAgentBoardingContext()

    const onFormSubmit = agentLoginForm.handleSubmit((data) => {
        if (isOtpSent) {
            verifyAgentOtp?.mutate(otp, {
                onSuccess: (res) => {
                    if (res.data.response === 'Verified') {
                        if (
                            agentDetailAPI?.stagecode === 'NEW' ||
                            agentDetailAPI?.stagecode === 'ONBD' ||
                            agentDetailAPI?.stagecode === 'KYCD' ||
                            agentDetailAPI?.stagecode === 'BANK'
                        ) {
                            if (agentDetailAPI?.stagecode === 'NEW') {
                                updateAgentDetail.mutate(
                                    {
                                        userId: agentDetailAPI?.userId,
                                        loggedUserID: agentDetailAPI?.userId,
                                        stagecode: 'ONBD',
                                    },
                                    {
                                        onSuccess: () =>
                                            navigate(
                                                `/agent-onboarding/kyc/${agentOnboardApiResp?.userid}`
                                            ),
                                    }
                                )
                                return
                            }

                            navigate(
                                `/agent-onboarding/kyc/${agentOnboardApiResp?.userid}`
                            )
                        } else if (
                            agentDetailAPI?.stagecode === 'APPD' ||
                            agentDetailAPI?.stagecode === 'TRCE' ||
                            agentDetailAPI?.stagecode === 'STCO'
                        ) {
                            navigate(
                                `/agent-onboarding/certificate/${agentOnboardApiResp?.userid}`
                            )
                        }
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
                    onSuccess: (res) => {
                        if (res.data.response?.userid) {
                            setIsOtpSent(true)
                            setAgentOnboardApiResp(res.data.response)
                            setSearchText(res.data.response?.userid)
                        }
                    },
                }
            )
        }
    })

    return {
        agentLoginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
    }
}
