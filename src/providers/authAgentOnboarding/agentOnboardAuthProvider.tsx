import { AxiosResponse } from 'axios'
import { differenceInDays } from 'date-fns'
import { useEffect, useMemo, useState } from 'react'
import { useMutation } from 'react-query'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAgentDetails } from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import { Nullable } from 'src/utilities'
import { AgentOnboardAuthContext, IAgentOnboardAuthContext } from '.'
import { useAgentBoardingContext } from '..'
import { useAgentOnboardStore } from './hooks/useAgentOnboardStore'
import { IAgentLoginAPIData, ILoginAgentData } from './types'

const PUBLIC_ROUTES = ['/agent-onboarding/login', '/agent-onboarding/kyc']

export const AgentOnboardAuthProvider = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const { agentLoggedInData, setAgentLoggedInData, reset } =
        useAgentOnboardStore()
    const [agentData, setAgentData] =
        useState<Nullable<IAgentLoginAPIData>>(null)
    const { agentDetailAPI } = useAgentBoardingContext()
    const { setSearchText } = useAgentDetails()

    useEffect(() => {
        setSearchText(agentLoggedInData?.userid ?? '')
    })

    const sendAgentOTP = useMutation(
        (values: ILoginAgentData) =>
            authAxios.post(getApiUrl('getAgentOnboardLogin'), values),
        {
            onSuccess: (res) => {
                if (res.data.response?.userid) setAgentData(res.data.response)
            },
            onError: (error) => console.error(error),
        }
    )

    const verifyAgentOtp = useMutation(
        ['getOTPvalidation'],
        (otp: string): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getOTPvalidation', {
                    otp,
                    refId: agentData?.refId ?? '',
                    otpScreen: 'AGNT',
                })
            ),
        {
            onSuccess: (res) => {
                if (res.data.response === 'Verified') {
                    setAgentLoggedInData(agentData)
                }
            },
            onError: (error) => console.log(error),
        }
    )

    useEffect(() => {
        if (!agentDetailAPI?.userId) {
            navigate('/agent-onboarding/login')
            return
        }
        if (
            (agentLoggedInData?.loginTime &&
                differenceInDays(
                    new Date(),
                    new Date(agentLoggedInData.loginTime)
                ) > 10) ||
            !agentLoggedInData ||
            location.pathname === '/agent-onboarding/logout'
        ) {
            reset()
            // setAgentLoggedInData(null)
            navigate('/agent-onboarding/login')
            return
        }

        if (agentLoggedInData?.refId) {
            if (
                agentDetailAPI?.stagecode === 'NEW' ||
                agentDetailAPI?.stagecode === 'ONBD'
            ) {
                navigate(`/agent-onboarding/kyc/${agentLoggedInData?.userid}`)
            } else if (agentDetailAPI?.stagecode === 'KYCD') {
                navigate(
                    `/agent-onboarding/kyc/${agentLoggedInData?.userid}?addAgentStep=addBankAccounts`
                )
            } else if (agentDetailAPI?.stagecode === 'BANK') {
                navigate(
                    `/agent-onboarding/kyc/${agentLoggedInData?.userid}?addAgentStep=MoreAboutYou`
                )
            } else if (
                agentDetailAPI?.stagecode === 'APPD' ||
                agentDetailAPI?.stagecode === 'TRCE' ||
                agentDetailAPI?.stagecode === 'STCO'
            ) {
                navigate(
                    `/agent-onboarding/certificate/${agentLoggedInData?.userid}`
                )
            }
            if (agentDetailAPI?.stagecode === 'APED') {
                toast('Please wait for Approval!')
                reset()
            }
        }
    }, [
        agentDetailAPI?.stagecode,
        agentDetailAPI?.userId,
        agentLoggedInData,
        location.pathname,
        navigate,
        reset,
        setAgentLoggedInData,
    ])

    const value: IAgentOnboardAuthContext = useMemo(
        () => ({
            sendAgentOTP,
            verifyAgentOtp,
            reset,
        }),
        [reset, sendAgentOTP, verifyAgentOtp]
    )

    return (
        <AgentOnboardAuthContext.Provider value={value}>
            <Outlet />
        </AgentOnboardAuthContext.Provider>
    )
}
