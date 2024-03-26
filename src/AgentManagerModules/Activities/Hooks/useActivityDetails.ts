import { format, formatDistance } from 'date-fns'
import { SetStateAction, useCallback, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { IDocFormat } from 'src/modules/Home'
import { useAgentManagerStore } from 'src/providers'
import {
    IActivityDetails,
    IComments,
    ICustomerAllDetails,
    IMessageLogs,
    IPostComment,
    Nullable,
    makeBase64,
} from 'src/utilities'

export const useActivityDetails = ({
    activity,
    setIsAddCommentOpen,
    docs,
    setDocs,
    activeComment,
    setActiveComment,
    setIsActivityClosure,
    setIsActivityRescheduling,
}: {
    activity?: Nullable<IActivityDetails>
    setIsAddCommentOpen: React.Dispatch<SetStateAction<boolean>>
    docs: Nullable<IDocFormat[]>
    setDocs: React.Dispatch<SetStateAction<Nullable<IDocFormat[]>>>
    activeComment: string
    setActiveComment: React.Dispatch<SetStateAction<string>>
    setIsActivityClosure: React.Dispatch<SetStateAction<boolean>>
    setIsActivityRescheduling: React.Dispatch<SetStateAction<boolean>>
}) => {
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)
    const [activityComments, setActivityComments] =
        useState<Nullable<IComments[]>>(null)
    const [commentText, setCommentText] = useState('')
    const [activityClosureSchedule, setActivityClosureSchedule] = useState<
        IMessageLogs[]
    >([])
    const { agentLoggedInData } = useAgentManagerStore()
    const userId = agentLoggedInData?.userid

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

    const cardActivitymoreText1 = (activityType: string) => {
        switch (activityType) {
            case 'NEW_LEADS_ASSIGNED':
                return `Assigned On: ${format(new Date(customerData?.addedOn ?? 0), 'dd-MMM-yy')} (${formatDistance(new Date(customerData?.addedOn ?? 0), new Date())} ago)`
            default:
                return `Unexcepted Error`
        }
    }

    const handleOpenActivityClosure = () => {
        setIsActivityClosure(true)
        setIsActivityRescheduling(false)
    }

    const handleOpenActivityPostponement = () => {
        setIsActivityClosure(false)
        setIsActivityRescheduling(true)
    }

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
            // queryClient.refetchQueries('getAgentActivities')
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

    return {
        customerData,
        getCustomer,
        cardActivitymoreText1,
        activityComments,
        getComments,
        commentText,
        setCommentText,
        postComment,
        handleDocs,
        postActivityComment,
        handleDeleteDoc,
        handleOpenActivityClosure,
        handleOpenActivityPostponement,
        handleRequestforClosureSchedule,
        activityClosureSchedule,
        getClosureScheduleActivity,
    }
}
