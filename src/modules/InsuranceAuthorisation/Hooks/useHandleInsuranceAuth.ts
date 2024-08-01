import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { ITokenDetails, Nullable, yup } from 'src/utilities'

export const useHandleInsuranceAuth = (
    proposalId: Nullable<string>,
    tokenDetails: Nullable<ITokenDetails>
) => {
    const [otp, setOtp] = useState<string>('')
    const [isOtpSent, setIsOtpSent] = useState(false)
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [searchParams, setSearchParams] = useSearchParams()
    const [refData, setRefData] = useState<string>('')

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

    const verifyOtp = useMutation(['verifyOtpInsurance'], () =>
        authAxios.post(
            getApiUrl('emailOrMobileVerifyOtp'),
            {
                refData,
                otp,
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

    const updateJourneyStatus = useMutation(
        ['updateJourneyStatus'],
        (params: {
            proposalUniqueId: string
            stage: 'PYMT' | 'DOC' | 'PFSD' | 'JRNY'
            status: 'CMPL' | 'PEND' | 'NA'
        }) => authAxios.put('updateJourneyStatus', params)
    )

    const handleSendOTP = () => {
        sendOtp.mutate(undefined, {
            onSuccess: (res) => {
                const data = res.data.reponse
                setIsOtpSent(true)
                setTimeRemaining(data.expiryTimer ?? 60)
                setRefData(data.messageID)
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
                // TODO: add a condition for resp
                updateJourneyStatus.mutate(
                    {
                        proposalUniqueId: proposalId ?? '',
                        stage: 'DOC',
                        status: 'CMPL',
                    },
                    {
                        onSuccess: (res) => {
                            searchParams.set('success', 'true')
                            setSearchParams(searchParams)
                            setIsOtpSent(false)
                        },
                    }
                )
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
