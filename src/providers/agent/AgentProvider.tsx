import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { Outlet } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IagentDetails, Nullable } from 'src/utilities'
import { AgentContext } from '.'
import { useLoginStore } from '..'

export const AgentProvider = () => {
    const { loggedInData: userLoggedInData } = useLoginStore()
    const [agentDetails, setAgentDetails] =
        useState<Nullable<IagentDetails>>(null)

    const getAgentDetails = useQuery(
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
            onSuccess: (res) => {
                setAgentDetails(res.data.response as IagentDetails)
            },
            onError: (error) => console.error(error),
            // select: (res) => res.data.response as IagentDetails,
            // placeholderData: undefined,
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
            getAgentDetails,
        }),
        [agentDetails, agentProfilePhoto, getAgentDetails, isUserLearning]
    )
    return (
        <AgentContext.Provider value={value}>
            <Outlet />
        </AgentContext.Provider>
    )
}
