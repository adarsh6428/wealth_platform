import { differenceInDays } from 'date-fns'
import { useEffect, useMemo, useState } from 'react'
import { useMutation } from 'react-query'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { Nullable } from 'src/utilities'
import { AgentManagerAuthContext, IAgentManagerAuthContext } from '.'
import {
    IAgentLoginAPIData,
    ILoginAgentManagerData,
    IVerifyAgentOTP,
    IVerifyAgentOTPv2,
} from '..'
import { useAgentManagerStore } from './hooks/useAgentManagerStore'

export const AgentManagerAuthProvider = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const {
        loggedInData: agentLoggedInData,
        setLoggedInData: setAgentLoggedInData,
        reset,
    } = useAgentManagerStore()
    const [agentManagerData, setAgentManagerData] =
        useState<Nullable<IAgentLoginAPIData>>(null)

    const sendAgentOTP = useMutation(
        (values: ILoginAgentManagerData) =>
            authAxios.post(getApiUrl('getAgentManagerLogin'), values),
        {
            onSuccess: (res) => {
                if (res.data.response?.userid) {
                    reset()
                    setAgentManagerData(res.data.response)
                }
            },
            onError: (error) => console.error(error),
        }
    )

    const verifyAgentOtp = useMutation(
        ['verifyUserOtpV2'],
        (values: IVerifyAgentOTP) =>
            authAxios.post(getApiUrl('verifyUserOtpV2'), values),
        {
            onSuccess: (res) => {
                const response = res.data?.response as IVerifyAgentOTPv2
                if (res.data.statusMsg === 'Success' && agentManagerData) {
                    setAgentLoggedInData({
                        ...agentManagerData,
                        tokenDetails: response.tokenResponse,
                    })
                    // setAgentDetailAPI(res.data.response)
                }
            },
            onError: (error) => console.log(error),
        }
    )

    useEffect(() => {
        if (
            !agentLoggedInData?.loginTime ||
            differenceInDays(
                new Date(),
                new Date(agentLoggedInData.loginTime)
            ) > 10 ||
            !agentLoggedInData ||
            location.pathname === '/agent-manager/logout'
        ) {
            reset()
            navigate('/agent-manager/login')
        }
    }, [agentLoggedInData, location.pathname, navigate, reset])

    const value: IAgentManagerAuthContext = useMemo(
        () => ({
            sendAgentOTP,
            verifyAgentOtp,
        }),
        [sendAgentOTP, verifyAgentOtp]
    )

    return (
        <AgentManagerAuthContext.Provider value={value}>
            <Outlet />
        </AgentManagerAuthContext.Provider>
    )
}
