import { useMemo } from 'react'
import { IAgentLabels, IQuickLinks } from 'src/utilities'
import { useAllAgentApi } from './useAllAgentApi'

const statusMap = {
    NEW: 'New Lead',
    ONBD: 'Onboarding Started',
    DP: 'Documentation Pending',
    APED: 'Approval Pending',
} as Record<string, string>

export const useAgentManagerAction = () => {
    const { data, isFetching } = useAllAgentApi({
        pageName: 'HIRING',
        stageCode: 'ALL',
        pageIndex: '0',
        pageSize: '0',
    })

    const agentLabels = data?.rowsCount as IAgentLabels[] | undefined

    const quickLinks: IQuickLinks[] = useMemo(
        () =>
            agentLabels
                ?.filter(({ labelCode }) => labelCode in statusMap)
                ?.map(({ labelCode, labelCount }) => ({
                    label: statusMap[labelCode],
                    count: labelCount,
                    isFetching,
                    data: null,
                    redirectTo: `/agent-manager/hiring?category=${labelCode}`,
                })) ?? [],

        [agentLabels, isFetching]
    )

    return {
        quickLinks,
    }
}
