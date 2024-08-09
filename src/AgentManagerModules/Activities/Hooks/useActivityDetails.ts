import { AxiosResponse } from 'axios'
import { differenceInDays } from 'date-fns'
import { useCallback, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers'
import { IAddLeadContext } from 'src/providers/addAgent'
import {
    IActivityDetails,
    IComments,
    ICustomerAllDetails,
    IGetMandateDetailsById,
    IMessageLogs,
    IPostComment,
    IuseActivityComment,
    Nullable,
    makeBase64,
} from 'src/utilities'

export const useActivityDetails = ({
    activity,
}: {
    activity?: IActivityDetails
}) => {
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)

    const daysRemaining = () => {
        if (activity?.endDate) {
            const days = differenceInDays(
                new Date(activity?.endDate),
                new Date()
            )
            if (days >= 0) {
                return `${days} Days Left`
            }
            return 'Due Date Passed'
        }
        return 'Due Today'
    }

    const getDividerColor = (priority: 'HIGH' | 'MEDIUM' | 'LOW') => {
        switch (priority) {
            case 'HIGH':
                return 'common.others'
            case 'MEDIUM':
                return 'warning.light'
                return
            case 'LOW':
                return 'warning.main'
            default:
                return 'common.white'
        }
    }

    const getCustomer = useQuery(
        ['getCustomerAllDetails', activity?.uniqueID],
        (): Promise<AxiosResponse> =>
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
            enabled: !!activity?.uniqueID,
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

    return {
        customerData,
        getCustomer,
        daysRemaining,
        getDividerColor,
        mandateDetails,
        isMandateLoading:
            getMandateDetails.isLoading || getMandateDetails.isFetching,
    }
}

export const useActivityReschedulingClosure = ({
    activity,
}: {
    activity: IActivityDetails
}) => {
    const [activityClosureSchedule, setActivityClosureSchedule] = useState<
        IMessageLogs[]
    >([])
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()
    const userId = agentLoggedInData?.userid

    const [AgentData, setAgentData] =
        useState<IAddLeadContext['AgentData']>(null)

    const getAgentDetails = useQuery(
        ['getAgentUserDetailContext'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAgentUserDetail', {
                    searchText: activity?.assignedTo ?? '',
                    searchType: 'USERID',
                })
            ),
        {
            onSuccess: (res) => {
                setAgentData(res.data.response)
            },
            onError: (error) => {
                console.error(error)
            },
            enabled: !!agentLoggedInData?.userid && !!activity,
        }
    )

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
            },
        }
    )

    const postClosureForm = useMutation({
        mutationFn: (payload: {
            remark: string
            stages: string
            nextActivityDate: string | null
            status: string
        }) =>
            authAxios.post(getApiUrl('postActivityScheduleLog'), {
                activityScheduleId: activity?.id,
                remark: payload.remark,
                createdBy: userId,
                stages: payload.stages,
                status: payload.status ?? '',
                nextActivityDate: payload.nextActivityDate,
            }),
        onSuccess: () => {
            getClosureScheduleActivity.refetch()
        },
    })

    const handleRequestforClosureSchedule = (payload: {
        remark: string
        stages: string
        date: string | null
        status: 'APPROVED' | 'DENIED'
    }) => {
        postClosureForm.mutate({
            remark: payload.remark,
            stages: payload.stages,
            nextActivityDate: payload.date,
            status: payload.status,
        })
    }
    return {
        handleRequestforClosureSchedule,
        postClosureForm,
        getClosureScheduleActivity,
        activityClosureSchedule,
        AgentData,
    }
}

export const useActivityComment = ({
    activity,
    setIsAddCommentOpen,
    docs,
    setDocs,
    activeComment,
    setActiveComment,
}: IuseActivityComment) => {
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()
    const userId = agentLoggedInData?.userid
    const [commentText, setCommentText] = useState('')
    const [activityComments, setActivityComments] =
        useState<Nullable<IComments[]>>(null)

    const [AgentData, setAgentData] =
        useState<IAddLeadContext['AgentData']>(null)

    const getAgentDetails = useQuery(
        ['getAgentUserDetailContext'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAgentUserDetail', {
                    searchText: activity?.assignedTo ?? '',
                    searchType: 'USERID',
                })
            ),
        {
            onSuccess: (res) => {
                setAgentData(res.data.response)
            },
            onError: (error) => {
                console.error(error)
            },
            enabled: !!agentLoggedInData?.userid && !!activity,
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

    const postComment = useMutation(
        ['pushActivityComment'],
        (data: IPostComment) =>
            authAxios.post(getApiUrl('pushActivityComment'), data),
        {
            onSuccess: () => {
                // const resData = res?.data?.response
                // setActivityComments(resData)
                getComments.refetch()
                setCommentText('')
                setIsAddCommentOpen(false)
                setDocs(null)
                setActiveComment('')
            },
        }
    )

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
            id: documentId.toString(),
        })
    }

    const handleDeleteComment = (commentId: string) => {
        deleteComment.mutate({
            delType: 'COMMENT',
            id: commentId.toString(),
        })
    }

    return {
        handleDeleteDoc,
        postActivityComment,
        handleDocs,
        getComments,
        postComment,
        activityComments,
        commentText,
        setCommentText,
        AgentData,
        getAgentDetails,
        handleDeleteComment,
        handleDeleteCommentAttachment,
    }
}
