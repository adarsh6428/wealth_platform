import { getMonth } from 'date-fns'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import { Nullable } from 'src/utilities'
import { IAgentPerformanceData } from '../productivity/types'

interface IAgentPerformanceParameter {
    agentID: string
    parametername: string
    totalTarget: number
    totalCompleted: number
    score: number
}

interface IProfilePerformanceRes {
    performanceType: string
    performanceValue: string
    totalEarning: string
    longestSalesStreak: string
    longestSalesStartDate: string
    longestSalesEndDate: string
}

interface IMasterProfilePerformance {
    beltCalculations: IAgentPerformanceParameter[]
    userPerformanceDetails: IProfilePerformanceRes
}
export const useAgentProfile = () => {
    const { loggedInData: userLoggedInData } = useLoginStore()
    const [profilePerformanceRes, setProfilePerformanceRes] =
        useState<IMasterProfilePerformance | null>(null)

    const [agentPerformanceData, setAgentPerformanceData] =
        useState<Nullable<IAgentPerformanceData>>(null)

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

    const productivityRank = useMemo(() => {
        const productivity = agentPerformanceData?.agentPerformances?.find(
            (performance) => performance.category?.toLowerCase() === 'total'
        )
        return productivity
    }, [agentPerformanceData?.agentPerformances])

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
        productivityRank,
        totalAgents: agentPerformanceData?.totalAgents ?? 0,
    }
}
