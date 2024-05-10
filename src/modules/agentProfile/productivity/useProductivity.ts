import { getMonth } from 'date-fns'
import React, { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import { Nullable } from 'src/utilities'
import { IAgentPerformance, ITopPerformingAgent } from './types'

export const useProductivity = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const tabValue = searchParams.get('tab') ?? 'leader'
    const [topAgents, setTopAgents] =
        useState<Nullable<ITopPerformingAgent[]>>(null)
    const [agentPerformance, setAgentPerformance] =
        useState<Nullable<IAgentPerformance[]>>(null)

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
                const response = res.data?.response as ITopPerformingAgent[]
                if (!response) return
                const sortedAgents = response.sort((a, b) => a.rank - b.rank)
                setTopAgents(sortedAgents)
            },
            onError: (error) => console.error(error),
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
                const response = res.data?.response as IAgentPerformance[]
                if (!response) return
                setAgentPerformance(response)
            },
            onError: (error) => console.error(error),
        }
    )

    const userAgentPerformance = useMemo(() => {
        if (!agentPerformance) return
        const user = agentPerformance.find(
            ({ category }) => category?.toLowerCase() === 'total'
        )
        return user
    }, [agentPerformance])

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setSearchParams({ tab: newValue }, { replace: true })
    }

    const handleSelectMonth = (month: number) => {
        setSelectedMonth(month)
    }

    return {
        topAgents,
        userAgentPerformance,
        agentPerformance,
        selectedMonth,
        tabValue,
        handleChange,
        handleSelectMonth,
    }
}
