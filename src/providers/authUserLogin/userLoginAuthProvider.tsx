import { differenceInDays } from 'date-fns'
import { useEffect, useMemo, useState } from 'react'
import { useMutation } from 'react-query'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { Nullable } from 'src/utilities'
import { IUserLoginAuthContext, UserLoginAuthContext } from '.'
import { IVerifyAgentOTP, IVerifyAgentOTPv2 } from '..'
import { useLoginStore } from './hooks/useLoginStore'
import { ILoginUserData, IUserLoginAPIData } from './types'

const PUBLIC_ROUTES = ['/login']

export const UserLoginAuthProvider = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const {
        loggedInData: userLoggedInData,
        setLoggedInData: setUserLoggedInData,
    } = useLoginStore()
    const [agentData, setAgentData] =
        useState<Nullable<IUserLoginAPIData>>(null)

    const sendAgentOTP = useMutation(
        (values: ILoginUserData) =>
            authAxios.post(getApiUrl('getAgentManagerLogin'), values),
        {
            onSuccess: (res) => {
                if (res.data.response?.userid) setAgentData(res.data.response)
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
                if (res.data.statusMsg === 'Success' && agentData) {
                    setUserLoggedInData({
                        ...agentData,
                        tokenDetails: response.tokenResponse,
                    })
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
    //                 refId: agentData?.refId ?? '',
    //                 otpScreen: 'APP',
    //             })
    //         ),
    //     {
    //         onSuccess: (res) => {
    //             if (res.data.response === 'Verified') {
    //                 setUserLoggedInData(agentData)
    //             }
    //         },
    //         onError: (error) => console.log(error),
    //     }
    // )

    useEffect(() => {
        if (
            !userLoggedInData?.loginTime ||
            differenceInDays(new Date(), new Date(userLoggedInData.loginTime)) >
                10
        ) {
            if (!window.flutter_inappwebview) setUserLoggedInData(null)
            navigate('/login') // TODO: comment this for development
            return
        }
        if (
            userLoggedInData?.refId &&
            PUBLIC_ROUTES.includes(location.pathname)
        ) {
            navigate('/') // TODO: comment this for development => If u go with Id${userLoggedInData?.userid}
        }
    }, [userLoggedInData, location.pathname, navigate, setUserLoggedInData])

    const value: IUserLoginAuthContext = useMemo(
        () => ({
            sendAgentOTP,
            verifyAgentOtp,
        }),
        [sendAgentOTP, verifyAgentOtp]
    )

    return (
        <UserLoginAuthContext.Provider value={value}>
            <Outlet />
        </UserLoginAuthContext.Provider>
    )
}
