import { AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers'
import { IagentDetails, Nullable } from 'src/utilities'

export const useAgentDetails = () => {
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()
    const [agentData, setAgentData] = useState<Nullable<IagentDetails>>(null)
    const userId = agentLoggedInData?.userid

    const getAgentDetails = useQuery(
        ['getAgentUserDetailContext'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAgentUserDetail', {
                    searchText: userId ?? '',
                    searchType: 'USERID',
                })
            ),
        {
            onSuccess: (res) => {
                setAgentData(res.data.response)
            },
            onError: (error) => {
                console.error(error)
            },
            enabled: !!userId && userId === agentLoggedInData?.userid,
        }
    )

    return {
        agentData,
    }
}
