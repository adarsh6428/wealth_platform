import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { IComments, Nullable } from 'src/utilities'
import { IActivitySidebar } from '.'

export const useActivityComment = ({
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
