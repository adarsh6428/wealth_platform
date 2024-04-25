import { useMemo } from 'react'
import { IQuickLinks } from 'src/utilities'
import { usePendingFNAApi } from '.'
import { usePendingApplicationApi } from './usePendingApplicationApi'

export const useAgentManagerAction = () => {
    const { data: pendingFnas, isFetching: isPendingFNAFetching } =
        usePendingFNAApi()
    const {
        data: pendingApplications,
        isFetching: isPendingApplicationFetching,
    } = usePendingApplicationApi()
    const { quickLinks } = useMemo(() => {
        const quickLinks: IQuickLinks[] = [
            {
                label: 'Pending Applications',
                count: pendingApplications?.length ?? 0,
                data: pendingApplications,
                isFetching: isPendingApplicationFetching,
                redirectTo: '/mutual-funds/cart/:BSEStarClientCode', // Note: redirect is not used as of now also bseId is not available here
            },
            {
                label: 'Pending FNA',
                count: pendingFnas?.length ?? 0,
                data: pendingFnas,
                isFetching: isPendingFNAFetching,
                redirectTo: '/fna',
            },
        ]
        return { quickLinks }
    }, [
        isPendingApplicationFetching,
        isPendingFNAFetching,
        pendingApplications,
        pendingFnas,
    ])

    return {
        quickLinks,
        // activityDetails,
        // pendingActivities,
        // todoActivities,
    }
}
