import { getMonth } from 'date-fns'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import { Nullable } from 'src/utilities'
import { IAgentPerformance } from '../productivity/types'

interface IProfilePerformanceRes {
    longestSalesEndDate: string
    longestSalesStartDate: string
    longestSalesStreak: string
    performanceType: string
    performanceValue: string
    totalEarning: string
}
export const useAgentProfile = () => {
    const { loggedInData: userLoggedInData } = useLoginStore()
    const [profilePerformanceRes, setProfilePerformanceRes] =
        useState<IProfilePerformanceRes | null>(null)

    const [agentPerformance, setAgentPerformance] =
        useState<Nullable<IAgentPerformance[]>>(null)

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
                const response = res.data?.response as IAgentPerformance[]
                if (!response) return
                setAgentPerformance(response)
            },
            onError: (error) => console.error(error),
        }
    )

    const productivity = useMemo(() => {
        const productivity = agentPerformance?.find(
            (performance) => performance.category?.toLowerCase() === 'total'
        )
        return productivity
    }, [agentPerformance])

    const getUserProfilePerformance = useQuery(
        ['getUserProfilePerformance', userLoggedInData?.userid],
        () =>
            authAxios.get(
                getApiUrl('getUserProfilePerformance', {
                    userId: userLoggedInData?.userid ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setProfilePerformanceRes(res.data.response)
            },
            onError: (error) => console.log(error),
            enabled: !!userLoggedInData?.userid,
        }
    )
    return {
        getUserProfilePerformance,
        profilePerformanceRes,
        productivity,
    }
}
