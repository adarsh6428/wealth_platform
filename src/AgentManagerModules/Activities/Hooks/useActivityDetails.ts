import { AxiosResponse } from 'axios'
import { SetStateAction, useCallback, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { IDocFormat } from 'src/modules/Home'
import { useAgentManagerStore } from 'src/providers'
import { IAddLeadContext } from 'src/providers/addAgent'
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
}: {
    activity?: IActivityDetails
}) => {
    const [customerData, setCustomerData] =
        useState<Nullable<ICustomerAllDetails>>(null)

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

    return {
        customerData,
        getCustomer,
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
    const { agentLoggedInData } = useAgentManagerStore()
    const userId = agentLoggedInData?.userid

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
        status: 'APPROVED' | 'DENY'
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
    }
}

export const useActivityComment = ({
    activity,
    setIsAddCommentOpen,
    docs,
    setDocs,
    activeComment,
}: {
    activity?: IActivityDetails
    setIsAddCommentOpen: React.Dispatch<SetStateAction<boolean>>
    docs: Nullable<IDocFormat[]>
    setDocs: React.Dispatch<SetStateAction<Nullable<IDocFormat[]>>>
    activeComment: string
}) => {
    const { agentLoggedInData } = useAgentManagerStore()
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
                    searchText: userId ?? '',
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

    const postComment = useMutation(
        ['pushActivityComment'],
        (data: IPostComment) =>
            authAxios.post(getApiUrl('pushActivityComment'), data),
        {
            onSuccess: (res) => {
                // const resData = res?.data?.response
                // setActivityComments(resData)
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
    }
}
