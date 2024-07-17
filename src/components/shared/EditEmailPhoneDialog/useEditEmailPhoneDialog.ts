import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from 'react-query'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentContext, useLoginStore } from 'src/providers'
import {
    emailRegex,
    indianPhoneNumberRegex,
    Nullable,
    yup,
} from 'src/utilities'

export interface IEmailMobilePayloadType {
    userId: string
    email?: string
    mobileNumber?: string
}

export interface IVerifyPayload {
    messageId: string
    otp: string
}

export interface IUserDetailsOtpUpdate {
    refId: string
    mobileNumber: string
    emailid: string
    userid: string
    expiryTimer: string
}

export const useEditEmailPhoneDialog = () => {
    const [otp, setOtp] = useState('')
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { agentDetails, getAgentDetails } = useAgentContext()
    const { updateAgentDetail } = useUpdateAgent()

    const [emailMobileChangeRes, setEmailMobileChangeRes] =
        useState<Nullable<IUserDetailsOtpUpdate>>()
    const [isEditSuccessDialogOpen, setIsEditSuccessDialogOpen] =
        useState(false)
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [isOtpSent, setIsOtpSent] = useState(false)

    const currentEditPhoneDialog = searchParams.get('update-mobile-address')

    const editEmailPhoneForm = useForm({
        defaultValues: {
            mobileNumber: '',
            emailId: '',
        },
        resolver: yupResolver(
            yup.object({
                mobileNumber:
                    currentEditPhoneDialog === 'Mobile'
                        ? yup
                              .string()
                              .required('Phone number is required')
                              .matches(
                                  indianPhoneNumberRegex,
                                  'Phone number is not valid'
                              )
                        : yup.string(),
                emailId:
                    currentEditPhoneDialog === 'Email'
                        ? yup
                              .string()
                              .required('Email is required')
                              .matches(emailRegex, 'Email is not valid')
                        : yup.string(),
            })
        ),
    })

    const handleSendOtp = editEmailPhoneForm.handleSubmit((data) => {
        setOtp('')
        const payload: IEmailMobilePayloadType = {
            ...(currentEditPhoneDialog === 'Email'
                ? { email: data.emailId }
                : { mobileNumber: data.mobileNumber }),
            userId: userLoggedInData?.userid ?? '',
        }
        requestMobileEmailChange.mutate(payload, {
            onSuccess: (res) => {
                setEmailMobileChangeRes(res.data.response)
                setIsOtpSent(true)
                setTimeRemaining(parseInt(res.data.response.expiryTimer, 10))
            },
        })
    })

    const handleVerifyOtp = () => {
        const payload: IVerifyPayload = {
            messageId: emailMobileChangeRes?.refId ?? '',
            otp,
        }
        emailOrMobileChangeVerifyOtp.mutate(payload, {
            onSuccess: () => {
                updateAgentDetail.mutate(
                    {
                        ...(currentEditPhoneDialog === 'Email'
                            ? {
                                  emailId:
                                      editEmailPhoneForm.watch('emailId') ?? '',
                              }
                            : {
                                  mobileNumber:
                                      editEmailPhoneForm.watch(
                                          'mobileNumber'
                                      ) ?? '',
                              }),
                        userId: userLoggedInData?.userid ?? '',
                        loggedUserID: userLoggedInData?.userid ?? '',
                    },
                    {
                        onSuccess: () => {
                            getAgentDetails.refetch()
                            setIsEditSuccessDialogOpen(true)

                            // getAge
                        },
                    }
                )
            },
        })
    }

    const requestMobileEmailChange = useMutation(
        (values: IEmailMobilePayloadType) =>
            authAxios.post(getApiUrl('updateEmailOrMobileNumber'), values)
    )

    const emailOrMobileChangeVerifyOtp = useMutation((values: IVerifyPayload) =>
        authAxios.post(getApiUrl('emailOrMobileVerifyOtp'), values)
    )

    const handleCloseDialog = () => {
        editEmailPhoneForm.reset()
        setEmailMobileChangeRes(null)
        setIsOtpSent(false)
        setTimeRemaining(0)
        setOtp('')
        navigate(-1)
    }

    return {
        otp,
        setOtp,
        isOtpSent,
        agentDetails,
        handleSendOtp,
        timeRemaining,
        handleVerifyOtp,
        setTimeRemaining,
        userLoggedInData,
        handleCloseDialog,
        editEmailPhoneForm,
        emailMobileChangeRes,
        isEditSuccessDialogOpen,
        setIsEditSuccessDialogOpen,
    }
}
