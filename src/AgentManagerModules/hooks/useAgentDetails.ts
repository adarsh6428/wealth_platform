import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentBoardingContext } from 'src/providers'

export const useAgentDetails = () => {
    const { setAgentDetailAPI } = useAgentBoardingContext()
    const [searchText, setSearchText] = useState<string>('')
    const [searchType, setSearchType] = useState<string>('USERID')

    const getAgentDetails = useQuery(
        ['getAgentUserDetail', searchText],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAgentUserDetail', {
                    searchText,
                    searchType,
                })
            ),
        {
            onSuccess: (res) => {
                console.log(res.data.response)

                setAgentDetailAPI(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: searchText.length !== 0,
        }
    )

    return {
        getAgentDetails,
        setSearchText,
        setSearchType,
    }
}
