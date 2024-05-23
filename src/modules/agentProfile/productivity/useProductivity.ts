import { getMonth } from 'date-fns'
import React, { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import { Nullable } from 'src/utilities'
import { IAgentPerformanceData, ITopPerformingAgentData } from './types'

export const useProductivity = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const tabValue = searchParams.get('tab') ?? 'leader'
    const [topAgentsData, setTopAgentsData] =
        useState<Nullable<ITopPerformingAgentData>>(null)
    const [agentPerformanceData, setAgentPerformanceData] =
        useState<Nullable<IAgentPerformanceData>>(null)

    const { loggedInData } = useLoginStore()
    const [selectedMonth, setSelectedMonth] = useState<number>(
        getMonth(new Date()) + 1
    )

    const getTopAgents = useQuery(
        ['getTopPerformingAgents', selectedMonth],
        () =>
            authAxios.get(
                getApiUrl('getTopPerformingAgents', {
                    userId: loggedInData?.userid ?? '',
                    month: selectedMonth.toString(),
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data?.response as ITopPerformingAgentData
                if (!response) return
                const agentPerformances = response?.agentPerformances?.sort(
                    (a, b) => a.rank - b.rank
                )
                setTopAgentsData({ ...response, agentPerformances })
            },
            onError: (error) => console.error(error),
            enabled: !!loggedInData?.userid,
        }
    )
    const getAgentPerformance = useQuery(
        ['getAgentPerformance'],
        () =>
            authAxios.get(
                getApiUrl('getAgentPerformance', {
                    userId: loggedInData?.userid ?? '',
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
            enabled: !!loggedInData?.userid,
        }
    )

    const userAgentPerformance = useMemo(() => {
        if (!agentPerformanceData) return
        const user = agentPerformanceData?.agentPerformances?.find(
            ({ category }) => category?.toLowerCase() === 'total'
        )
        return user
    }, [agentPerformanceData])

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setSearchParams({ tab: newValue }, { replace: true })
    }

    const handleSelectMonth = (month: number) => {
        setSelectedMonth(month)
    }

    return {
        topAgentsData,
        userAgentPerformance,
        agentPerformanceData,
        selectedMonth,
        tabValue,
        handleChange,
        handleSelectMonth,
    }
}
