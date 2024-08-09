import { format, formatDistance, isToday } from 'date-fns'
import { SetStateAction, useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { EFundSetupSteps, useLoginStore } from 'src/providers'
import {
    IActivityDetails,
    IComments,
    ICustomerAllDetails,
    IGetMandateDetailsById,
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
    activeComment,
    setActiveComment,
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
    activeComment: string
    setActiveComment: React.Dispatch<SetStateAction<string>>
}) => {
    const { loggedInData: userLoggedInData } = useLoginStore()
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

    const [mandateDetails, setMandateDetails] =
        useState<Nullable<IGetMandateDetailsById>>(null)
    const getMandateDetails = useQuery(
        ['getMandateRegistrationOnMandateId'],
        () =>
            authAxios.get(
                getApiUrl('getMandateRegistrationOnMandateId', {
                    mandateId: activity?.otherKeyID ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setMandateDetails(res.data.response)
            },
            onError: (err) => {
                console.log(err)
            },
            enabled:
                !!activity?.id &&
                activity?.activityName === 'MANDATE_APPROVAL_FAILED',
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
                setActiveComment('')
            },
        }
    )

    const handleDocs = useCallback(
        ({ imgList }: { imgList: FileList }) => {
            const uploaded = Array.from(imgList).map(async (file) => {
                if (
                    !file.type.startsWith('image/') &&
                    file.type !== 'application/pdf'
                ) {
                    toast.error('Only image and PDF files are allowed')
                    return null
                }
                if (file.size > 5 * 1024 * 1024) {
                    toast.error('File Size greater than 5MB')
                    return null
                }
                const toBeConvertedFile = file
                const base64File = await makeBase64(toBeConvertedFile)
                return { image: base64File, name: file.name }
            })

            Promise.all(uploaded).then((res) => {
                const validFiles = res.filter(
                    (file): file is { image: string; name: string } =>
                        file !== null
                )
                setDocs(validFiles)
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
            ...(activeComment && { id: activeComment }), // Edit Comment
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
                const data = res.data.response
                const updateArray = data.map(
                    (item: { nextactivitydate: string }) => ({
                        ...item,
                        nextActivityDate: item.nextactivitydate,
                    })
                )
                setActivityClosureSchedule(updateArray)
                console.log(activityClosureSchedule)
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
                status: 'REQUEST_FOR_APPROVAL',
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
                setActiveComment('')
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
                    label: 'Request Scheduling',
                    action: () => handleOpenActivityPostponement(),
                },
                {
                    label: 'Request Closure',
                    action: () => handleOpenActivityClosure(),
                },
                // {
                //     label: 'Close Activity',
                //     action: () => {
                //         updateActivityStatus.mutate({
                //             status: 'CLOSED',
                //         })
                //     },
                // },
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
            MEETING: [
                {
                    label: 'Request Rescheduling',
                    action: () => {
                        handleClose()
                        navigate(`/${activity?.uniqueID}/prospect-profile`)
                    },
                },
            ],
            MANDATE_APPROVAL_FAILED: [
                {
                    label: 'Redirect to Link',
                    action: () =>
                        navigate(
                            `/${activity?.uniqueID}/mutual-funds/setupForm?bseId=${mandateDetails?.bseclientRegistrationId}&activeStep=${EFundSetupSteps.mandateRegistration}`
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
        }
        return { takeActionMasters }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activity?.uniqueID, mandateDetails])

    const cardActivitymoreText1 = (activityType: string) => {
        switch (activityType) {
            case 'NEW_LEADS_ASSIGNED':
                return `Assigned On: ${format(new Date(customerData?.addedOn ?? 0), 'dd-MMM-yy')} (${formatDistance(new Date(customerData?.addedOn ?? 0), new Date())} ago)`
            case 'MEETING': {
                const startDate = activity?.startDate ?? ''
                const formattedDate = startDate
                    ? `${format(new Date(startDate), 'H:mm a')} (${isToday(new Date(startDate)) ? 'Today' : format(new Date(startDate), 'do MMM')})`
                    : ''
                return formattedDate
            }
            case 'MANDATE_APPROVAL_FAILED': {
                return `Mandate Name: ${mandateDetails?.mandatename ?? ''}`
            }
            default:
                return ``
        }
    }

    const cardActivitymoreText2 = (activityType: string) => {
        switch (activityType) {
            case 'MANDATE_APPROVAL_FAILED': {
                return `Mandate Amount: ${mandateDetails?.amount ?? ''}`
            }
            default:
                return ``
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
        handleDeleteDoc,
        handleStatusChange,
        handleRequestforClosureSchedule,
        handleDeleteCommentAttachment,
        handleDeleteComment,
        activityClosureSchedule,
        getClosureScheduleActivity,
        cardActivitymoreText1,
        cardActivitymoreText2,
    }
}
