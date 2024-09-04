import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    AUMAndSIPGrowth,
    IGetAUMGrowth,
    IGetSPHoldings,
    IMfHoldings,
    Nullable,
    SPreportinput,
} from 'src/utilities'

export const useAgentMfAUMDashboard = () => {
    const { agentId } = useParams()
    const [agentAUMData, setAgentAUMData] =
        useState<Nullable<IGetAUMGrowth>>(null)
    const [filteredAUMData, setFilteredAUMData] = useState<AUMAndSIPGrowth[]>(
        []
    )
    const [filteredActiveSIPData, setFilteredActiveSIPData] = useState<
        AUMAndSIPGrowth[]
    >([])
    const [filteredAvgSIPData, setFilteredAvgSIPData] = useState<
        AUMAndSIPGrowth[]
    >([])

    const [agentMFHoldings, setAgentMFHoldings] = useState<IMfHoldings[]>([])
    const [totalSIPHoldings, setTotalSIPHolding] =
        useState<Nullable<IGetSPHoldings>>(null)
    const [totalSTPHoldings, setTotalSTPHolding] =
        useState<Nullable<IGetSPHoldings>>(null)
    const [totalSWPHoldings, setTotalSWPHolding] =
        useState<Nullable<IGetSPHoldings>>(null)

    const [docPath, setDocPath] = useState<Nullable<string>>(null)

    const getAUMAndSIPGrowthMetrics = useQuery(
        ['getAUMAndSIPGrowthMetrics'],
        () =>
            authAxios.get(
                getApiUrl('getAUMAndSIPGrowthMetrics', {
                    userId: agentId ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const response = res.data?.response as IGetAUMGrowth
                setAgentAUMData(response)
                setFilteredAUMData(response.aumGrowthCharts)
                setFilteredActiveSIPData(response.sipCountGrowthCharts)
                setFilteredAvgSIPData(response.sipAmountGrowthCharts)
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
                parentCustomerId,
                investingFor,
                jointLife1CustomerName,
                jointLife2CustomerName,
                minorCustomerName,
            } = item

            if (!map.has(clientCode)) {
                map.set(clientCode, {
                    fullname,
                    parentCustomerId,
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

    const fetchDataByType = async (type: string) => {
        const response = await authAxios.get(
            getApiUrl('getSipStpSwpByAgentId', { userId: agentId ?? '', type })
        )
        return response.data?.response as IGetSPHoldings
    }

    const sipQuery = useQuery(
        ['getSipStpSwpByAgentId', 'SIP'],
        () => fetchDataByType('SIP'),
        {
            onSuccess: (response) => {
                setTotalSIPHolding(response)
            },
        }
    )

    const stpQuery = useQuery(
        ['getSipStpSwpByAgentId', 'STP'],
        () => fetchDataByType('STP'),
        {
            onSuccess: (response) => {
                setTotalSTPHolding(response)
            },
        }
    )

    const swpQuery = useQuery(
        ['getSipStpSwpByAgentId', 'SWP'],
        () => fetchDataByType('SWP'),
        {
            onSuccess: (response) => {
                setTotalSWPHolding(response)
            },
        }
    )

    const getGenerateSystematicInvestmentsReport = useMutation(
        ['generateSystematicInvestmentsReport'],
        (values: SPreportinput) =>
            authAxios.post(
                getApiUrl('generateSystematicInvestmentsReport'),
                values
            ),
        {
            onSuccess: (res) => {
                const resData = res?.data?.response
                setDocPath(resData)
            },
            onError: (err) => {
                console.log(err)
            },
        }
    )

    return {
        agentAUMData,
        filteredAUMData,
        setFilteredAUMData,
        filteredActiveSIPData,
        setFilteredActiveSIPData,
        filteredAvgSIPData,
        setFilteredAvgSIPData,
        agentMFHoldings,
        aggregateDataByClientCode,
        getAgentMFHoldings,
        totalSIPHoldings,
        totalSTPHoldings,
        totalSWPHoldings,
        getGenerateSystematicInvestmentsReport,
        docPath,
        isLoading:
            sipQuery.isLoading && stpQuery.isLoading && swpQuery.isLoading,
        graphLoading: getAUMAndSIPGrowthMetrics.isLoading,
    }
}
