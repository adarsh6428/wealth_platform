import { format, formatDistance } from 'date-fns'
import { SetStateAction, useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { useNavigate } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { EFundSetupSteps, useLoginStore } from 'src/providers'
import {
    IActivityDetails,
    IComments,
    ICustomerAllDetails,
    IMessageLogs,
    IPostComment,
    Nullable,
    TakeActionMasters,
    makeBase64,
} from 'src/utilities'

export interface IDocFormat {
    image: string
    name: string
}
export const useActivityDetails = ({
    activity,
    handleClose,
    setIsAddCommentOpen,
    docs,
    setDocs,
    setIsActivityClosure,
    setIsActivityRescheduling,
    setShowTakeActionOptions,
    setIsCompletionDateChangeOpen,
}: {
    activity?: Nullable<IActivityDetails>
    handleClose: () => void
    setIsAddCommentOpen: React.Dispatch<SetStateAction<boolean>>
    docs: Nullable<IDocFormat[]>
    setDocs: React.Dispatch<SetStateAction<Nullable<IDocFormat[]>>>
    setIsActivityClosure: React.Dispatch<SetStateAction<boolean>>
    setIsActivityRescheduling: React.Dispatch<SetStateAction<boolean>>
    setShowTakeActionOptions: React.Dispatch<SetStateAction<boolean>>
    setIsCompletionDateChangeOpen: React.Dispatch<SetStateAction<boolean>>
}) => {
    const { userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)
    const [activityComments, setActivityComments] =
        useState<Nullable<IComments[]>>(null)
    const [activityClosureSchedule, setActivityClosureSchedule] = useState<
        IMessageLogs[]
    >([])
    const [commentText, setCommentText] = useState('')
    const navigate = useNavigate()

    const getCustomer = useQuery(
        ['getCustomerAllDetails', activity?.uniqueID],
        () =>
            authAxios.get(
                getApiUrl('getCustomerAllDetails', {
                    customerId: activity?.uniqueID ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setCustomerData(resData)
                console.log(resData)
            },
            onError: (err) => console.log(err),
            enabled:
                !!activity?.uniqueID &&
                activity?.activityName === 'NEW_LEADS_ASSIGNED',
        }
    )

    const getComments = useQuery(
        ['getActivityComments', activity],
        () =>
            authAxios.get(
                getApiUrl('getActivityComments', {
                    activityId: activity?.id ?? '',
                })
            ),
        {
            enabled: !!activity?.id,
            onSuccess: (res) => {
                const resData: IComments[] = res?.data?.response
                const sortedData = resData?.sort(
                    (c1, c2) =>
                        new Date(c2.createdOn).getTime() -
                        new Date(c1.createdOn).getTime()
                )
                setActivityComments(sortedData)
            },
        }
    )

    const postComment = useMutation(
        ['pushActivityComment'],
        (data: IPostComment) =>
            authAxios.post(getApiUrl('pushActivityComment'), data),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setActivityComments(resData)
                getComments.refetch()
                setCommentText('')
                setIsAddCommentOpen(false)
                setDocs(null)
            },
        }
    )

    const handleDocs = useCallback(
        ({ imgList }: { imgList: FileList }) => {
            const uploaded = Array.from(imgList).map(async (file) => {
                const toBeConvertedFile = file
                const base64File = await makeBase64(toBeConvertedFile)
                return { image: base64File, name: file.name }
            })
            Promise.all(uploaded).then((res) => {
                setDocs(res)
            })
        },
        [setDocs]
    )

    const handleDeleteDoc = (docName: string) => {
        setDocs((prevState) => {
            if (prevState) {
                const filteredDocs = prevState.filter(
                    (doc) => doc.name !== docName
                )
                return filteredDocs.length > 0 ? filteredDocs : null
            }
            return null
        })
    }

    const postActivityComment = () => {
        postComment.mutate({
            comments: commentText,
            activityScheduleId: activity?.id ?? '',
            createdBy: userId ?? '',
            lstdocument: docs?.map((doc) => ({
                docfile: doc.image.slice(doc.image.indexOf(',') + 1),
                docname: doc.name,
                contentyype: doc.image.substring(
                    doc.image.indexOf('data:') + 5,
                    doc.image.indexOf(';')
                ),
            })),
        })
    }
    const queryClient = useQueryClient()

    const updateActivityStatus = useMutation({
        mutationFn: (payload: { status?: string; date?: string }) =>
            authAxios.post(getApiUrl('updateActivityStatus'), {
                activityScheduleId: activity?.id,
                status: payload.status,
                updatedBy: userId,
                date: payload.date,
            }),
        onSuccess: () => {
            queryClient.refetchQueries('getAgentActivities')
            // handleClose()
        },
    })

    const handleStatusChange = () => {
        if (activity?.status === 'WIP') {
            updateActivityStatus.mutate({
                status: 'OPEN',
            })
        } else {
            updateActivityStatus.mutate({
                status: 'WIP',
            })
        }
    }

    // Request for Closure Form - Start
    const getClosureScheduleActivity = useQuery(
        ['getActivityScheduleLog', activity],
        () =>
            authAxios.get(
                getApiUrl('getActivityScheduleLog', {
                    activityId: activity?.id ?? '',
                })
            ),
        {
            enabled: !!activity?.id,
            onSuccess: (res) => {
                setActivityClosureSchedule(res.data.response)
            },
        }
    )

    const postClosureForm = useMutation({
        mutationFn: (payload: {
            remark: string
            stages: string
            nextActivityDate?: string
            status?: string
        }) =>
            authAxios.post(getApiUrl('postActivityScheduleLog'), {
                activityScheduleId: activity?.id,
                remark: payload.remark,
                createdBy: userId,
                stages: payload.stages,
                status: payload.status ?? '',
                nextActivityDate: payload.nextActivityDate ?? null,
            }),
        onSuccess: () => {
            queryClient.refetchQueries('getAgentActivities')
            getClosureScheduleActivity.refetch()
            // handleClose()
        },
    })

    const handleRequestforClosureSchedule = (payload: {
        remark: string
        stages: string
        date?: string
    }) => {
        postClosureForm.mutate({
            remark: payload.remark,
            stages: payload.stages,
            nextActivityDate: payload.date,
        })
    }

    const deleteComment = useMutation(
        ['updateActivityComment'],
        ({ id, delType }: { id: string; delType: string }) =>
            authAxios.post(getApiUrl('updateActivityComment'), {
                id,
                deleteType: delType,
                updatedBy: userId,
            }),
        {
            onSuccess: () => {
                getComments.refetch()
            },
        }
    )

    const handleDeleteCommentAttachment = (documentId: string) => {
        deleteComment.mutate({
            delType: 'DOCUMENT',
            id: documentId,
        })
    }

    const handleDeleteComment = (commentId: string) => {
        deleteComment.mutate({
            delType: 'COMMENT',
            id: commentId,
        })
    }

    const handleOpenActivityClosure = () => {
        setIsActivityClosure(true)
        setIsActivityRescheduling(false)
        setShowTakeActionOptions(false)
    }

    const handleOpenActivityPostponement = () => {
        setIsActivityClosure(false)
        setIsActivityRescheduling(true)
        setShowTakeActionOptions(false)
    }

    // MASTERS FOR TAKE ACTION BUTTON
    const { takeActionMasters } = useMemo(() => {
        const takeActionMasters: TakeActionMasters = {
            NEW_LEADS_ASSIGNED: [
                {
                    label: 'Start client creation flow',
                    action: () => {
                        navigate(`/${activity?.uniqueID}/profile`)
                    },
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
            ],
            PITCH_PRODUCT: [
                {
                    label: 'Send Suggestions Link',
                    action: () => {
                        navigate(`/${activity?.uniqueID}/mutual-funds`)
                        handleClose()
                    },
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            RETAKE_FNA_GOAL: [
                {
                    label: 'Retake FNA now',
                    action: () => console.log('clicked Retake FNA now'),
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            COLLECT_PAYMENT: [
                {
                    label: 'Send Payment link to Customer',
                    action: () => console.log('clicked send payment link'),
                },
                {
                    label: 'Copy Payment link to Clipboard',
                    action: () => console.log('clicked send payment link'),
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            COLLECT_FAILED_PAYMENT: [
                {
                    label: 'Send Payment link to Customer',
                    action: () => {
                        console.log('clicked send payment link')
                        handleClose()
                    },
                },
                {
                    label: 'Copy Payment link to Clipboard',
                    action: () => {
                        console.log('clicked send payment link')
                        handleClose()
                    },
                },
                {
                    label: 'Register Payment - Cash / Cheque',
                    action: () => {
                        console.log('clicked register cheque')
                        handleClose()
                    },
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            CLIENT_REGISTRATION_FAILED: [
                {
                    label: 'Retry Mutual Fund setup',
                    action: () => {
                        navigate(`/${activity?.uniqueID}/mutual-funds/`)
                    },
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            REGISTER_MANDATE: [
                {
                    label: 'Resume Mandate Now',
                    action: () =>
                        navigate(
                            `/${activity?.uniqueID}/mutual-funds/setupForm?bseId=${activity?.otherKeyID}&activeStep=${EFundSetupSteps.mandateRegistration}`
                        ),
                },
                {
                    label: 'Request Scheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            MANDATE_REGISTRATION_FAILED: [
                {
                    label: 'Redirect to Link',
                    action: () =>
                        navigate(
                            `/${activity?.uniqueID}/mutual-funds/setupForm?bseId=${activity?.otherKeyID}&activeStep=${EFundSetupSteps.mandateRegistration}`
                        ),
                },
                {
                    label: 'Close Activity',
                    action: () => {
                        updateActivityStatus.mutate({
                            status: 'CLOSED',
                        })
                    },
                },
            ],
            MUTUAL_FUND_TRANSACTION_FAILED: [
                {
                    label: 'Retry Mandate Flow',
                    action: () =>
                        navigate(
                            `/${activity?.uniqueID}/mutual-funds/setupForm?bseId=${activity?.otherKeyID}`
                        ),
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            UPSELL_CROSS_SELL: [
                {
                    label: 'Send Product Link',
                    action: () => {
                        console.log('clicked product link')
                        handleClose()
                    },
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            COMPLETE_APPLICATION: [
                {
                    label: 'Resume Application form',
                    action: () => {
                        console.log('resume application form')
                        handleClose()
                    },
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            RENEWAL_PAYMENT_COLLECTION: [
                {
                    label: 'Send Payment Link to Consumer',
                    action: () => {
                        console.log('send payment link')
                        handleClose()
                    },
                },
                {
                    label: 'Copy Payment Link to Clipboard',
                    action: () => {
                        console.log('Copy Payment Link')
                        handleClose()
                    },
                },
                {
                    label: 'Register Payment - Cash / Cheque',
                    action: () => {
                        console.log('Register Payment')
                        handleClose()
                    },
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            RENEWAL_PAYMENT_NOTICE: [
                {
                    label: 'Send Payment notice to Customer',
                    action: () => {
                        console.log('send payment')
                        handleClose()
                    },
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            BIRTHDAY_GREETINGS: [
                {
                    label: 'Send Birthday Greetings',
                    action: () => {
                        handleClose()
                        console.log('greeted')
                    },
                },
                {
                    label: 'Send Whatsapp message',
                    action: () => {
                        handleClose()
                        console.log('greeted')
                    },
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            ANNIVERSARY_WISHESH: [
                {
                    label: 'Send Anniversary Greetings',
                    action: () => console.log('greeted'),
                },
                {
                    label: 'Send Whatsapp message',
                    action: () => console.log('greeted'),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            MARRIAGE_WISHESH: [
                {
                    label: 'Send Congratulations Greetings',
                    action: () => console.log('greeted'),
                },
                {
                    label: 'Send Whatsapp message',
                    action: () => console.log('greeted'),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            GENERAL_CATCH_UP: [
                {
                    label: 'Start direct sale',
                    action: () => {
                        console.log('direct sale')
                        handleClose()
                    },
                },
                {
                    label: 'Edit financial assesment data',
                    action: () => {
                        console.log('direct sale')
                        handleClose()
                    },
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            REGULATORY_TRAINING: [
                {
                    label: 'Start learning',
                    action: () => {
                        console.log('start learning')
                        handleClose()
                    },
                },
                {
                    label: 'Request completion date change',
                    action: () => {
                        setIsCompletionDateChangeOpen(true)
                        handleClose()
                        console.log('request completion')
                    },
                },
            ],
            CERTIFICATION_RENEWAL: [
                {
                    label: 'View my certificates',
                    action: () => {
                        console.log('view my certificate')
                        handleClose()
                    },
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            PRODUCT_TRAINING: [
                {
                    label: 'Start learning',
                    action: () => {
                        console.log('start learning')
                        handleClose()
                    },
                },
                {
                    label: 'Request completion date change',
                    action: () => {
                        handleClose()
                        console.log('request completion')
                    },
                },
            ],
            SKILL_DEVELOPMENT: [
                {
                    label: 'Start learning',
                    action: () => {
                        console.log('start learning')
                        handleClose()
                    },
                },
                {
                    label: 'Update completion date',
                    action: () => {
                        handleClose()
                        console.log('request completion')
                    },
                },
            ],
            ADDITIONAL_INVESTMENT: [
                {
                    label: 'Send product link',
                    action: () => {
                        console.log('send product link')
                        handleClose()
                    },
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            NFO: [
                {
                    label: 'Send product link',
                    action: () => {
                        console.log('send product link')
                        handleClose()
                    },
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            APPROVE_MF_TRADE: [
                {
                    label: 'Send Approval Link to Customer',
                    action: () => {
                        console.log('send approval')
                        handleClose()
                    },
                },
                {
                    label: 'Copy payment link to clipboard',
                    action: () => {
                        console.log('send approval')
                        handleClose()
                    },
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            RENEWAL_OF_SIP: [
                {
                    label: 'Send renewal link to Customer',
                    action: () => {
                        console.log('send renewal')
                        handleClose()
                    },
                },
                {
                    label: 'Copy renewal link to clipboard',
                    action: () => {
                        handleClose()
                        console.log('copy link')
                    },
                },
                {
                    label: 'Request Closure/Customer not interested',
                    action: () => handleOpenActivityClosure(),
                },
            ],
            COMPLETE_FNA_GOAL: [
                {
                    label: 'Resume fna now',
                    action: () => {
                        navigate(`/${activity?.uniqueID}/fna`)
                    },
                },
                {
                    label: 'Request Rescheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
            ],
        }
        return { takeActionMasters }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activity?.uniqueID])

    interface Details {
        [key: string]: {
            dateFromTo?: boolean
            activityTitle?: boolean
            activityDesc?: boolean
            customerAgentDetail?: boolean
            planProductDetail?: boolean
            moreText1?: boolean
            moreText2?: boolean
            assignedBy?: boolean
        }
    }

    const handleShowHideContent = (activityType: string) => {
        const defaultDataShow = {
            dateFromTo: true,
            activityTitle: true,
            activityDesc: true,
            customerAgentDetail: true,
        }

        const details: Details = {
            NEW_LEADS_ASSIGNED: {
                moreText1: true,
            },
        }

        return {
            ...defaultDataShow,
            ...details[activityType],
        }
    }

    const cardActivityTitle = (activityType: string, name: string) => {
        switch (activityType) {
            case 'NEW_LEADS_ASSIGNED':
                return `Contact this new lead - ${name}, assigned to you recently.`
            case 'PITCH_PRODUCT':
                return `Advise these life insurance products to your new customer.`
            case 'COMPLETE_FNA_GOAL':
                return `Complete ${name}'s Financial Profile Assessment & Goal Planning.`
            case 'RETAKE_FNA_GOAL':
                return `Renew ${name}'s Financial Profile Assessment.`
            case 'COLLECT_PAYMENT':
                return `Collect pending payment from ${name}!`
            case 'COLLECT_FAILED_PAYMENT':
                return `Collect failed payment from ${name}.`
            case 'CLIENT_REGISTRATION_FAILED':
                return `${name}'s registration at BSE has failed. Retry again.`
            case 'REGISTER_MANDATE':
                return `Close ${name}'s pending mutual fund mandate.`
            case 'MUTUAL_FUND_TRANSACTION_FAILED':
                return `${name}'s mandate registration has failed. Please retry.`
            case 'UPSELL_CROSS_SELL':
                return `New cross-sell opportunity to ${name}.`
            case 'COMPLETE_APPLICATION':
                return `Close ongoing application from ${name}.`
            case 'ADDITIONAL_INVESTMENT':
                return `Recommended more investments to ${name}.`
            case 'APPROVE_MF_TRADE':
                return `${name}'s approval on Mutual Fund transactions is pending.`
            case 'RENEWAL_PAYMENT_COLLECTION':
                return `Time to collect premium from ${name} for his renewal.`
            case 'RENEWAL_PAYMENT_NOTICE':
                return `Inform ${name} about their upcoming renewal, well in advance.`
            case 'RENEWAL_OF_SIP':
                return `${name}'s SIP renewal is pending.`
            case 'BIRTHDAY_GREETINGS':
                return `Don't miss out on wishing ${name} for their birthday!`
            case 'WEDDING ANNIVERSARY':
                return `It was ${name}'s wedding anniversary recently.`
            case 'MARRIAGE_WISHESH':
                return `Your client - ${name}, entered a new life stage recently.`
            case 'GENERAL_CATCH_UP':
                return `It's time for a quick catchup with your client - ${name}.`
            default:
                return `Unexpected Error`
        }
    }

    const cardActivityDesText = (activityType: string, name: string) => {
        switch (activityType) {
            case 'NEW_LEADS_ASSIGNED':
                return `Please contact the customer and try to take an online/offline assignment to discuss it further.`
            case 'PITCH_PRODUCT':
                return `You have recently completed all analysis for your new customer ${name}. Discuss a suitable product with him with to improve his FNA score.`
            case 'COMPLETE_FNA_GOAL':
                return `You have not yet completed the required analysis activities for your new customer. Please work with them to get a holistic picture of their finances.`
            case 'RETAKE_FNA_GOAL':
                return `${name}'s previous assessment was more than 365 days ago. It's time to re-assess his finances.`
            case 'COLLECT_PAYMENT':
                return `${name}'s previous assessment was more than 365 days ago. It's time to re-assess his finances.`
            case 'COLLECT_FAILED_PAYMENT':
                return `${name}'s payment for his life insurance application didn't go through. You can ask them to retry payment or collect a different record of payment made.`
            case 'CLIENT_REGISTRATION_FAILED':
                return `Reach out to the client and retry with fresh details.`
            case 'REGISTER_MANDATE':
                return `Mandate was not recorded even after 7 days of initial account onboarding.`
            case 'MUTUAL_FUND_TRANSACTION_FAILED':
                return `You can retry mandate registration with different details this time for better chances for success.`
            case 'UPSELL_CROSS_SELL':
                return `With the recent <product> that has been purchased by ${name} yesterday, we feel this <product> can be a perfect additional buy.`
            case 'COMPLETE_APPLICATION':
                return `Payment for Life Insurance application is collected 2 days ago. Submission of the final form is still pending.`
            case 'ADDITIONAL_INVESTMENT':
                return `Feasible market conditions call for additional investments by all types of investors.`
            case 'APPROVE_MF_TRADE':
                return `${name} has not approved the transaction yet on the link that was shared with them.`
            case 'RENEWAL_PAYMENT_COLLECTION':
                return `Advise client to pay their renewal fee to avoid their policy from getting lapsed.`
            case 'RENEWAL_PAYMENT_NOTICE':
                return `Inform client about their renewal in advance so that they can manage their expenses.`
            case 'RENEWAL_OF_SIP':
                return `${name} has not approved the transaction yet on the link that was shared with them.`
            case 'BIRTHDAY_GREETINGS':
                return `It's important to communicate with clients on special occasions.`
            case 'WEDDING ANNIVERSARY':
                return `It's important to communicate with clients on special occasions.`
            case 'MARRIAGE_WISHESH':
                return `It's important to communicate with clients on special occasions.`
            case 'GENERAL_CATCH_UP':
                return `Have a general talk with ${name} about their experience with WealthRight, and if they are looking for any financial advisory or needs.`
            default:
                return `Unexcepted Error`
        }
    }

    const cardActivitymoreText1 = (activityType: string) => {
        switch (activityType) {
            case 'NEW_LEADS_ASSIGNED':
                return `Assigned On: ${format(new Date(customerData?.addedOn ?? 0), 'dd-MMM-yy')} (${formatDistance(new Date(customerData?.addedOn ?? 0), new Date())} ago)`
            default:
                return `Unexcepted Error`
        }
    }

    return {
        takeActionMasters,
        customerData,
        getCustomer,
        commentText,
        setCommentText,
        postActivityComment,
        activityComments,
        getComments,
        handleDocs,
        postComment,
        updateActivityStatus,
        handleShowHideContent,
        handleDeleteDoc,
        cardActivityTitle,
        cardActivityDesText,
        handleStatusChange,
        handleRequestforClosureSchedule,
        handleDeleteCommentAttachment,
        handleDeleteComment,
        activityClosureSchedule,
        getClosureScheduleActivity,
        cardActivitymoreText1,
    }
}
