import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosResponse } from 'axios'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import { IUserLoginAPIData, useLoginAuth, useLoginStore } from 'src/providers'
import {
    ITokenDetails,
    Nullable,
    indianPhoneNumberRegex,
    yup,
} from 'src/utilities'

export interface ILoginForm {
    mobileNumber: string
    loginUserType: string
}

export const useLogin = () => {
    const [otp, setOtp] = useState<string>('')
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const [timeRemaining, setTimeRemaining] = useState(0)

    const [loginApiResp, setLoginApiResp] = useState<IUserLoginAPIData | null>(
        null
    )
    const [supportedBioMetric, setSupportedBioMetric] =
        useState<Nullable<'faceID' | 'touchID'>>(null)
    const [showFace, setShowFace] = useState(false)

    const { sendAgentOTP, verifyAgentOtp } = useLoginAuth()
    const { loggedInData: userLoggedInData, setLoggedInData } = useLoginStore()
    const { updateAgentDetail } = useUpdateAgent()

    const loginForm = useForm({
        defaultValues: {
            mobileNumber: '',
            loginUserType: 'APP',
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

    const handleVerifyOtp = () => {
        if (verifyAgentOtp?.isLoading || otp.length !== 6) return
        if (window.flutter_inappwebview) {
            window.flutter_inappwebview
                ?.callHandler('getFirebaseToken')
                .then((firebaseToken: string) => {
                    verifyAgentOtp?.mutate(
                        {
                            otp,
                            refId: loginApiResp?.refId ?? '',
                            otpScreen: 'APP',
                            userId: loginApiResp?.userid ?? '',
                            deviceid: firebaseToken,
                        },
                        {
                            onSuccess: () => {
                                updateAgentDetail.mutate({
                                    userId: loginApiResp?.userid ?? '',
                                    loggedUserID: loginApiResp?.userid ?? '',
                                    deviceid: firebaseToken,
                                })
                            },
                        }
                    )
                })
            return
        }
        verifyAgentOtp?.mutate({
            otp,
            refId: loginApiResp?.refId ?? '',
            otpScreen: 'APP',
            userId: loginApiResp?.userid ?? '',
        })
    }
    const otpSuccessCallback = (res: AxiosResponse) => {
        if (res.data.response?.userid) {
            setIsOtpSent(true)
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
            setLoginApiResp(res.data.response)
        }
    }

    const onFormSubmit = loginForm.handleSubmit((data) => {
        sendAgentOTP?.mutate(
            {
                mobileNumber: data.mobileNumber ?? '',
                loginUserType: data.loginUserType ?? '',
            },
            {
                onSuccess: otpSuccessCallback,
            }
        )
        setOtp('')
    })

    const getToken = useMutation(
        'getTokenUser',
        () =>
            authAxios.get(
                getApiUrl('getTokenUser', {
                    userId: userLoggedInData?.userid ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data?.response as ITokenDetails
                if (!userLoggedInData || !response) return
                setLoggedInData({
                    ...userLoggedInData,
                    loginTime: new Date(),
                    tokenDetails: response,
                })
            },
        }
    )

    const initiateTouchId = () => {
        window.flutter_inappwebview
            ?.callHandler('initiateTouchId')
            .then((res: boolean) => {
                console.log('initiateTouchIdRes', res)
                if (res) {
                    getToken.mutate()
                }
            })
    }
    const initiateFaceId = () => {
        setShowFace(true)
        window.flutter_inappwebview
            ?.callHandler('InitiateFaceId')
            .then((res: boolean) => {
                console.log('InitiateFaceIdRes', res)
                if (res) {
                    getToken.mutate()
                }
            })
            .finally(() => setShowFace(false))
    }

    useEffect(() => {
        window.flutter_inappwebview
            ?.callHandler('getSuportedBioMetrics')
            .then((res: string) => {
                try {
                    const parsedRes = JSON.parse(res)
                    if (parsedRes?.touchId) {
                        setSupportedBioMetric('touchID')
                        return
                    }
                    if (parsedRes?.faceId) {
                        setSupportedBioMetric('faceID')
                    }
                } catch (error) {
                    console.log(error)
                }
            })
    }, [])

    return {
        timeRemaining,
        showFace,
        loginForm,
        onFormSubmit,
        otp,
        isOtpSent,
        setOtp,
        supportedBioMetric,
        initiateTouchId,
        initiateFaceId,
        userLoggedInData,
        handleVerifyOtp,
        sendAgentOTP,
        verifyAgentOtp,
        setTimeRemaining,
    }
}
