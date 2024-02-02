import { differenceInDays } from 'date-fns'
import { useEffect, useMemo, useState } from 'react'
import { useMutation } from 'react-query'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { Nullable } from 'src/utilities'
import { AgentManagerAuthContext, IAgentManagerAuthContext } from '.'
import { IAgentLoginAPIData, ILoginAgentManagerData, IVerifyAgentOTP } from '..'
import { useAgentManagerStore } from './hooks/useAgentManager'

// const PUBLIC_ROUTES = ['/agent-onboarding/login', '/agent-onboarding/kyc']

export const AgentManagerAuthProvider = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const { agentLoggedInData, setAgentLoggedInData, reset } =
        useAgentManagerStore()
    const [agentManagerData, setAgentManagerData] =
        useState<Nullable<IAgentLoginAPIData>>(null)

    const sendAgentOTP = useMutation(
        (values: ILoginAgentManagerData) =>
            authAxios.post(getApiUrl('getAgentOnboardLogin'), values),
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
        ['verifyUserOtp'],
        (values: IVerifyAgentOTP) =>
            authAxios.post(getApiUrl('verifyUserOtp'), values),
        {
            onSuccess: (res) => {
                if (res.data.statusMsg === 'Success') {
                    setAgentLoggedInData(agentManagerData)
                    // setAgentDetailAPI(res.data.response)
                }
            },
            onError: (error) => console.log(error),
        }
    )

    // const verifyAgentOtp = useMutation(
    //     ['getOTPvalidation'],
    //     (otp: string): Promise<AxiosResponse> =>
    //         authAxios.get(
    //             getApiUrl('getOTPvalidation', {
    //                 otp,
    //                 refId: agentManagerData?.refId ?? '',
    //                 otpScreen: 'AGMT',
    //             })
    //         ),
    //     {
    //         onSuccess: (res) => {
    //             if (res.data.response === 'Verified') {
    //                 setAgentLoggedInData(agentManagerData)
    //             }
    //         },
    //         onError: (error) => console.log(error),
    //     }
    // )

    useEffect(() => {
        if (
            (agentLoggedInData?.loginTime &&
                differenceInDays(
                    new Date(),
                    new Date(agentLoggedInData.loginTime)
                ) > 10) ||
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
