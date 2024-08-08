import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { ITokenDetails, Nullable, yup } from 'src/utilities'

export const useHandleInsuranceAuth = (
    proposalId: Nullable<string>,
    tokenDetails: Nullable<ITokenDetails>,
    mobileNumber: Nullable<string>,
    customerFirstName: Nullable<string>
) => {
    const [otp, setOtp] = useState<string>('')
    const [isOtpSent, setIsOtpSent] = useState(false)
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [searchParams, setSearchParams] = useSearchParams()
    const [messageId, setMessageId] = useState<string>('')

    const authForm = useForm({
        defaultValues: {
            confirmation: false,
        },
        resolver: yupResolver(
            yup.object({
                confirmation: yup
                    .boolean()
                    .required()
                    .test(
                        'requiredTrue',
                        'Please select the confirmation',
                        (value) => !!value
                    ),
            })
        ),
    })

    const sendOtp = useMutation(['sendAuthorisationOtp'], () =>
        authAxios.post(
            getApiUrl('sendMessage'),
            {
                uniqueid: proposalId ?? '',
                messagetype: 'PROPOSALFORMVERIFYOTP',
                isSms: true,
                isSMSOTP: true,
                Receivernumber: mobileNumber ?? '',
                lstKeyword: [
                    {
                        key: '@CUSTOMER',
                        value: customerFirstName,
                    },
                ],
            },
            {
                ...(tokenDetails && {
                    headers: {
                        Authorization: `Bearer ${tokenDetails?.accessToken}`,
                    },
                }),
            }
        )
    )

    const verifyOtp = useMutation(['verifyProposalForm'], () =>
        authAxios.post(
            getApiUrl('verifyProposalForm'),
            {
                messageId,
                otp,
                proposaluniqueid: proposalId ?? '',
            },
            {
                ...(tokenDetails && {
                    headers: {
                        Authorization: `Bearer ${tokenDetails?.accessToken}`,
                    },
                }),
            }
        )
    )

    const handleSendOTP = () => {
        sendOtp.mutate(undefined, {
            onSuccess: (res) => {
                const data = res.data.response
                setIsOtpSent(true)
                setTimeRemaining(data.expiryTimer ?? 60)
                setMessageId(data.messageID)
                const remainingTimeTimer = setInterval(() => {
                    setTimeRemaining((prevTime) => {
                        if (prevTime - 1 <= 0) {
                            clearInterval(remainingTimeTimer)
                            return 0
                        }

                        return prevTime - 1
                    })
                }, 1000)
            },
        })
    }

    const handleVerifyOTP = authForm.handleSubmit(() => {
        verifyOtp.mutate(undefined, {
            onSuccess: (res) => {
                if (res.data.response === 'MVER') {
                    searchParams.set('success', 'true')
                    setSearchParams(searchParams)
                    setIsOtpSent(false)
                }
            },
        })
    })

    return {
        otp,
        setOtp,
        authForm,
        isOtpSent,
        setIsOtpSent,
        handleSendOTP,
        timeRemaining,
        handleVerifyOTP,
        setTimeRemaining,
    }
}
