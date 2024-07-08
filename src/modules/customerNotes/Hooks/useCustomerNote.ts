import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { IComments, Nullable } from 'src/utilities'

interface IActivitySidebar {
    id: string
    activityName: string
    uniqueID: string
    startDate: string
    endDate: string
    closedDate: string
    taskHeading: string
    taskSubHeading: string
    taskDescription: string
    remarks: string
    status: string
    redirectionURL: string
    assignedTo: string
    assignedBy: string
    createdon: string
    createdby: string
    updatedon: string
    updatedby: string
    otherKeyID: string
    assignedName: string
}

export const useCustomerNote = ({
    activity,
}: {
    activity: IActivitySidebar
}) => {
    const [activityComments, setActivityComments] =
        useState<Nullable<IComments[]>>(null)
    const [isAddCommentOpen, setIsAddCommentOpen] = useState<boolean>(false)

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

    return {
        activityComments,
        isAddCommentOpen,
        setIsAddCommentOpen,
    }
}
