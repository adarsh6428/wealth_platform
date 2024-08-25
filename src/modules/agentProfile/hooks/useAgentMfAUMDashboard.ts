import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    AUMGrowthChart,
    IGetAUMGrowth,
    IMfHoldings,
    Nullable,
} from 'src/utilities'

export const useAgentMfAUMDashboard = () => {
    const { agentId } = useParams()
    const [agentAUMData, setAgentAUMData] =
        useState<Nullable<IGetAUMGrowth>>(null)
    const [filteredAUMData, setFilteredAUMData] = useState<AUMGrowthChart[]>([])
    const [agentMFHoldings, setAgentMFHoldings] = useState<IMfHoldings[]>([])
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
    const getAgentMFHoldings = useQuery(
        ['AgentHoldings'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('AgentHoldings', {
                    userId: agentId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                setAgentMFHoldings(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: !!agentId,
        }
    )

    const aggregateDataByClientCode = (data: IMfHoldings[]) => {
        const map = new Map()

        data.forEach((item) => {
            const {
                clientCode,
                overAllXirr,
                currentvalue,
                transactionCount,
                return: returnValue,
                fullname,
                investingFor,
                jointLife1CustomerName,
                jointLife2CustomerName,
                minorCustomerName,
            } = item

            if (!map.has(clientCode)) {
                map.set(clientCode, {
                    fullname,
                    clientCode,
                    investingFor,
                    transactionCount: 0,
                    currentvalue: 0,
                    return: 0,
                    overAllXirr,
                    jointLife1CustomerName,
                    jointLife2CustomerName,
                    minorCustomerName,
                })
            }

            const record = map.get(clientCode)
            record.transactionCount += transactionCount
            record.currentvalue += currentvalue
            record.return += returnValue

            map.set(clientCode, record)
        })

        return Array.from(map.values())
    }

    return {
        agentAUMData,
        filteredAUMData,
        setFilteredAUMData,
        agentMFHoldings,
        aggregateDataByClientCode,
        getAgentMFHoldings,
    }
}
