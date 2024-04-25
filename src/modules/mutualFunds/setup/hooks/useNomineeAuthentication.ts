import axios, { AxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useMFSetupFormContext } from 'src/providers'

export const useNomineeAuthentication = (customerId: string) => {
    const [otpError, setOtpError] = useState<string>()
    const [otp, setOtp] = useState('')
    const [isGeneratingOtp, setIsGeneratingOtp] = useState(false)
    const [resendOtpCounter, setResendOtpCounter] = useState(40)
    const [otpRefId, setOtpRefId] = useState<string>()
    const [isPending, setIsPending] = useState(true)
    const { bseClientDetails } = useMFSetupFormContext()
    const [searchParams] = useSearchParams()
    const bseClientCode =
        bseClientDetails?.bseRegistrationId || searchParams.get('bseId') || ''

    const sendOtpForNomineeAuth = useMutation(
        ['sendOtpForNomineeAuth'],
        (data: {
            customerId: string
            bseClientCode: string
            ipAddress: string
        }) => authAxios.post(getApiUrl('sendOtpForNomineeAuth'), data),
        {
            onSuccess: (res) => {
                setIsGeneratingOtp(true)
                setResendOtpCounter(res.data.response?.expiryTimer ?? 60)
                setOtpRefId(res.data.response?.otpRefId)
            },
        }
    )

    const getUserIp = useMutation(
        ['getUserIp', customerId],
        () => axios.get('https://api.ipify.org?format=json'),
        {
            onSuccess: (res) => {
                sendOtpForNomineeAuth.mutate({
                    customerId: customerId ?? '',
                    ipAddress: res.data.ip,
                    bseClientCode,
                })
            },
        }
    )

    const postOtp = useMutation(
        ['verifyOtpForNomineeAuth'],
        (data: { messageId: string; otp: string }) =>
            authAxios.post(getApiUrl('verifyOtpForNomineeAuth'), data),
        {
            onSuccess: () => {
                console.log('Otp auth success')
                setIsGeneratingOtp(false)
                setIsPending(false)
            },
            onError: (err: AxiosError) => {
                setOtpError(err.message)
            },
        }
    )

    const verifyOtp = () => {
        if (otp.length < 6) setOtpError('Invalid OTP')
        else {
            postOtp.mutate({
                messageId: otpRefId ?? '',
                otp,
            })
            setOtpError(undefined)
        }
    }
    const handleOtp = () => {
        if (!isGeneratingOtp) getUserIp.mutate()
        else verifyOtp()
    }
    const resendOtp = () => {
        getUserIp.mutate()
    }
    useEffect(() => {
        if (isGeneratingOtp) {
            const remainingTimeTimer = setTimeout(() => {
                if (resendOtpCounter > 0) {
                    setResendOtpCounter((prevTime) => prevTime - 1)
                }
            }, 1000)

            return () => {
                clearTimeout(remainingTimeTimer)
            }
        }
        return () => {}
    }, [resendOtpCounter, isGeneratingOtp])
    return {
        otp,
        setOtp,
        otpError,
        verifyOtp,
        isGeneratingOtp,
        setIsGeneratingOtp,
        resendOtpCounter,
        handleOtp,
        isPending,
        resendOtp,
        postOtp,
        getUserIp,
        sendOtpForNomineeAuth,
    }
}
