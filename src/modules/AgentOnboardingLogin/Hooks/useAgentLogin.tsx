import { yupResolver } from '@hookform/resolvers/yup'
import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from 'react-query'
import { useAgentDetails } from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import { IAgentLoginAPIData, useAgentOnboardAuth } from 'src/providers'
import { indianPhoneNumberRegex, yup } from 'src/utilities'

export const useAgentLogin = () => {
    const [otp, setOtp] = useState<string>('')
    const [timeRemaining, setTimeRemaining] = useState(0)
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

    const onFormSubmit = agentLoginForm.handleSubmit((data) => {
        sendAgentOTP?.mutate(
            {
                mobileNumber: data.mobileNumber ?? '',
                loginUserType: data.loginUserType ?? '',
            },
            {
                onSuccess: otpSuccessCallback,
            }
        )
    })

    const otpSuccessCallback = (res: AxiosResponse) => {
        if (res.data.response?.userid) {
            setIsOtpSent(true)
            setAgentOnboardApiResp(res.data.response)
            setSearchText(res.data.response?.userid)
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
        }
    }

    const handleVerifyOtp = () => {
        if (verifyAgentOtp?.isLoading || otp.length !== 6) return
        verifyAgentOtp?.mutate({
            otp,
            refId: agentOnboardApiResp?.refId ?? '',
            otpScreen: 'AGNT',
            userId: agentOnboardApiResp?.userid ?? '',
        })
    }

    return {
        agentLoginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
        timeRemaining,
        setTimeRemaining,
        handleVerifyOtp,
        sendAgentOTP,
        verifyAgentOtp,
    }
}

export interface Answer {
    questansid: number
    answer: string
    questionid: number
    istrue: number
    addeddate: string
}

interface Question {
    questionID: number
    questionDesc: string
    randomNumber: string
    answers: Answer[]
}

export interface IQuizSelectedAnswers {
    answerid: number
    userid: string
    questionid: number
}

export const useQuizOnboarding = () => {
    const [quizCategory, setQuizCategory] = useState('GENERAL')
    const [quizQuestions, setQuizQuestions] = useState<Question[]>([])

    const getQuizQuestions = useQuery(
        ['getQuestionWithAnswer'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getQuestionWithAnswer', {
                    category: quizCategory,
                })
            ),
        {
            onSuccess: (res) => {
                setQuizQuestions(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
        }
    )

    const postUserQuestionAnswer = useMutation(
        ['saveUserQuestionAnswer'],
        (values: IQuizSelectedAnswers[]) =>
            authAxios.post(getApiUrl('saveUserQuestionAnswer'), values)
    )

    return {
        quizQuestions,
        getQuizQuestions,
        postUserQuestionAnswer,
    }
}
