import { AxiosError, AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { Outlet } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IagentDetails } from 'src/utilities'
import { AgentContext } from '.'
import { useLoginStore } from '..'

export const AgentProvider = () => {
    const [agentDetails, setAgentDetails] = useState<IagentDetails>()
    const { loggedInData: userLoggedInData } = useLoginStore()

    const getAgentDetails = useQuery(
        ['getAgentUserDetail', userLoggedInData?.userid],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAgentUserDetail', {
                    searchText: userLoggedInData?.userid ?? '',
                    searchType: 'USERID',
                })
            ),
        {
            onSuccess: (res) => {
                setAgentDetails(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: !!userLoggedInData?.userid,
        }
    )

    const isUserLearning = useMemo(
        () => !agentDetails || agentDetails?.stagecode === 'STCO',
        [agentDetails]
    )

    const value = useMemo(
        () => ({ isUserLearning, agentDetails, setAgentDetails }),
        [agentDetails, isUserLearning]
    )
    return (
        <AgentContext.Provider value={value}>
            <Outlet />
        </AgentContext.Provider>
    )
}
