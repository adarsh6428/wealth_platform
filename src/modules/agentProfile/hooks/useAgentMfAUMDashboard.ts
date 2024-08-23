import { useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { AUMGrowthChart, IGetAUMGrowth, Nullable } from 'src/utilities'

export const useAgentMfAUMDashboard = () => {
    const { agentId } = useParams()
    const [agentAUMData, setAgentAUMData] =
        useState<Nullable<IGetAUMGrowth>>(null)
    const [filteredAUMData, setFilteredAUMData] = useState<AUMGrowthChart[]>([])

    useQuery(
        ['getAUMGrowth'],
        () =>
            authAxios.get(getApiUrl('getAUMGrowth', { userId: agentId ?? '' })),
        {
            onSuccess: (res) => {
                const response = res.data?.response as IGetAUMGrowth
                setAgentAUMData(response)
                setFilteredAUMData(response.aumGrowthCharts)
            },
            enabled: !!agentId,
        }
    )

    return { agentAUMData, filteredAUMData, setFilteredAUMData }
}
