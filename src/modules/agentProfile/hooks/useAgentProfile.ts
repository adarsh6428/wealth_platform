import { getMonth } from 'date-fns'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import { IGetReviewLogData, Nullable } from 'src/utilities'
import { IAgentPerformanceData } from '../productivity/types'

export const useAgentProfile = () => {
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { agentId } = useParams()
    const [agentPerformanceData, setAgentPerformanceData] =
        useState<Nullable<IAgentPerformanceData>>(null)
    const [prospectCount, setProspectCount] = useState<number>(0)
    const [agentReviewData, setAgentReviewData] =
        useState<Nullable<IGetReviewLogData>>(null)

    const getAgentPerformance = useQuery(
        ['getAgentPerformance'],
        () =>
            authAxios.get(
                getApiUrl('getAgentPerformance', {
                    userId: userLoggedInData?.userid ?? '',
                    month: (getMonth(new Date()) + 1).toString(),
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data?.response as IAgentPerformanceData
                if (!response) return
                setAgentPerformanceData(response)
            },
            onError: (error) => console.error(error),
            enabled: !!userLoggedInData?.userid,
        }
    )

    const getProspectCount = useQuery(
        ['GetUserLeadDetails'],
        () =>
            authAxios.get(
                getApiUrl('GetUserLeadDetails', {
                    userId: userLoggedInData?.userid ?? '',
                    tabValue: 'STARTNEW',
                })
            ),
        {
            onSuccess: (res) => {
                const prospectCountData = res.data.response.filter(
                    (item: { tag: string }) =>
                        item.tag === 'Propspect' || item.tag === 'Prospect'
                ).length
                setProspectCount(prospectCountData)
            },
        }
    )

    const productivityRank = useMemo(() => {
        const productivity = agentPerformanceData?.agentPerformances?.find(
            (performance) => performance.category?.toLowerCase() === 'total'
        )
        return productivity
    }, [agentPerformanceData?.agentPerformances])

    const getReviewLogsData = useQuery(
        ['getReviewLogs'],
        () =>
            authAxios.post(getApiUrl('getReviewLogs'), {
                userID: agentId ?? '',
            }),
        {
            onSuccess: (res) => {
                const response = res.data?.response as IGetReviewLogData
                setAgentReviewData(response)
            },
            enabled: !!agentId,
        }
    )

    return {
        productivityRank,
        totalAgents: agentPerformanceData?.totalAgents ?? 0,
        prospectCount,
        agentReviewData,
    }
}
