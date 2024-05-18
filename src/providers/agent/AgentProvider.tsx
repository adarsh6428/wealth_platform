import { AxiosResponse } from 'axios'
import { useMemo } from 'react'
import { useQuery } from 'react-query'
import { Outlet } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IagentDetails } from 'src/utilities'
import { AgentContext } from '.'
import { useLoginStore } from '..'

export const AgentProvider = () => {
    const { loggedInData: userLoggedInData } = useLoginStore()

    const { data: agentDetails } = useQuery(
        [
            'getAgentUserDetail',
            userLoggedInData?.userid,
            userLoggedInData?.loginTime,
        ],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAgentUserDetail', {
                    searchText: userLoggedInData?.userid ?? '',
                    searchType: 'USERID',
                })
            ),
        {
            onError: (error) => console.error(error),
            select: (res) => res.data.response as IagentDetails,
            placeholderData: undefined,
            enabled: !!userLoggedInData?.userid,
        }
    )

    const agentProfilePhoto = useMemo(
        () =>
            agentDetails?.userDocs?.find(({ shortname }) => shortname === 'APP')
                ?.docpath,
        [agentDetails?.userDocs]
    )

    const isUserLearning = useMemo(
        () => agentDetails?.stagecode === 'STCO',
        [agentDetails]
    )

    const value = useMemo(
        () => ({
            isUserLearning,
            agentDetails,
            agentProfilePhoto,
        }),
        [agentDetails, agentProfilePhoto, isUserLearning]
    )
    return (
        <AgentContext.Provider value={value}>
            <Outlet />
        </AgentContext.Provider>
    )
}
