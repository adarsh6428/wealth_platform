import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'

interface IProfilePerformanceRes {
    longestSalesEndDate: string
    longestSalesStartDate: string
    longestSalesStreak: string
    performanceType: string
    performanceValue: string
    totalEarning: string
}
export const useAgentProfilePerformance = () => {
    const { loggedInData: userLoggedInData } = useLoginStore()
    const [profilePerformanceRes, setProfilePerformanceRes] =
        useState<IProfilePerformanceRes | null>(null)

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
    }
}
