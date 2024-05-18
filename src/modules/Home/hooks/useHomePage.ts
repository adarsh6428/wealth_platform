import { format } from 'date-fns'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import {
    IActivityDetails,
    IQuickLinks,
    IQuickLinksData,
    Nullable,
} from 'src/utilities'

export const useHomePage = () => {
    const [activityDetails, setActivityDetails] =
        useState<Nullable<IActivityDetails[]>>(null)
    const [pendingFnas, setPendingFnas] =
        useState<Nullable<IQuickLinksData[]>>(null)
    const [pendingApplications, setPendingApplications] =
        useState<Nullable<IQuickLinksData[]>>(null)
    const [selectedDate, setSelectedDate] = useState(new Date())
    const { loggedInData: userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid
    const data = {
        startDate: format(selectedDate, 'dd-MM-yyyy'),
        assignedTo: userId,
    }

    const getAgentActivities = useQuery(
        ['getAgentActivities', selectedDate],
        () => authAxios.post(getApiUrl('getAgentActivities'), data),
        {
            enabled: !activityDetails && !!userId && !!selectedDate,
            onSuccess: (res) => {
                const resData = res.data.response
                setActivityDetails(resData)
            },
        }
    )

    const customersWithPendingFna = useQuery(
        ['getCustomersWithPendingFna'],
        () =>
            authAxios.get(
                getApiUrl('getCustomersWithPendingFna', {
                    userId: userId ?? '',
                })
            ),
        {
            enabled: !pendingFnas && !!userId,
            onSuccess: (res) => {
                const resData = res.data.response
                setPendingFnas(resData)
            },
        }
    )

    const customersWithPendingApplications = useQuery(
        ['getCustomersWithPendingApplications'],
        () =>
            authAxios.get(
                getApiUrl('getCustomersWithPendingApplications', {
                    userId: userId ?? '',
                })
            ),
        {
            enabled: !pendingApplications && !!userId,
            onSuccess: (res) => {
                const resData = res.data.response
                setPendingApplications(resData)
            },
        }
    )
    const { pendingActivities, todoActivities } = useMemo(() => {
        const pendingActivities = activityDetails?.filter(
            (activity) => new Date(activity.endDate ?? new Date()) < new Date()
        )
        const todoActivities = activityDetails?.filter(
            (activity) => new Date(activity.endDate ?? new Date()) >= new Date()
        )
        return { pendingActivities, todoActivities }
    }, [activityDetails])

    const { quickLinks } = useMemo(() => {
        const quickLinks: IQuickLinks[] = [
            {
                label: 'Pending Applications',
                count: pendingApplications?.length ?? 0,
                data: pendingApplications,
                isFetching: customersWithPendingApplications.isFetching,
                redirectTo: '/mutual-funds/cart/:BSEStarClientCode', // Note: redirect is not used as of now also bseId is not available here
            },
            {
                label: 'Pending FNA',
                count: pendingFnas?.length ?? 0,
                data: pendingFnas,
                isFetching: customersWithPendingFna.isFetching,
                redirectTo: '/fna',
            },
        ]
        return { quickLinks }
    }, [
        customersWithPendingApplications.isFetching,
        customersWithPendingFna.isFetching,
        pendingApplications,
        pendingFnas,
    ])

    return {
        getAgentActivities,
        activityDetails,
        selectedDate,
        setSelectedDate,
        pendingActivities,
        todoActivities,
        quickLinks,
        isApiLoading:
            getAgentActivities.isLoading ||
            customersWithPendingFna.isLoading ||
            customersWithPendingApplications.isLoading,
    }
}
