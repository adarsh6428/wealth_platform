import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { yup } from 'src/utilities'

export const useHandleInsuranceAuth = () => {
    const [otp, setOtp] = useState<string>('')
    const [isOtpSent, setIsOtpSent] = useState(false)
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [searchParams, setSearchParams] = useSearchParams()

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

    const handleSendOTP = () => {
        // searchParams.set('otpSent', 'true')
        // setSearchParams(searchParams)

        // TODO: mutate the sent otp

        setIsOtpSent(true)
        setTimeRemaining(60)
        const remainingTimeTimer = setInterval(() => {
            setTimeRemaining((prevTime) => {
                if (prevTime - 1 <= 0) {
                    clearInterval(remainingTimeTimer)
                    return 0
                }

                return prevTime - 1
            })
        }, 1000)
    }

    const handleVerifyOTP = () => {
        authForm.handleSubmit(() => {
            // console.log(values)
            searchParams.set('success', 'true')
            setSearchParams(searchParams)
            setIsOtpSent(false)
        })()
    }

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
