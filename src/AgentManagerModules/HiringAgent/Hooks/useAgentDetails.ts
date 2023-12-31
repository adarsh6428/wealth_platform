import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { IagentDetails } from 'src/utilities'

export const useAgentDetails = () => {
    const [agentDetailAPI, setAgentDetailAPI] = useState<IagentDetails>()
    const [searchText, setSearchText] = useState<string>('')
    const [searchType, setSearchType] = useState<string>('USERID')
    console.log(searchText)
    console.log(
        getApiUrl('getAgentUserDetail', {
            searchText,
            searchType,
        })
    )
    const getAgentDetails = useQuery(
        ['getAgentUserDetail'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAgentUserDetail', {
                    searchText,
                    searchType,
                })
            ),
        {
            onSuccess: (res) => {
                setAgentDetailAPI(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: searchText.length !== 0,
        }
    )

    return {
        agentDetailAPI,
        getAgentDetails,
        setSearchText,
    }
}
