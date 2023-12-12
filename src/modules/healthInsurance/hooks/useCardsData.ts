import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useHealthContext } from 'src/providers'

export const useCustomApiRequest = () => {
    const { apiHeaderData } = useHealthContext()
    const [healthProductSuggestion, setHealthProductSuggestion] = useState({})

    const customProductSuggestion = useQuery(
        ['healthGetProductSuggestion'],
        (): Promise<AxiosResponse> =>
            authAxios.post(
                getApiUrl('healthGetProductSuggestion'),
                apiHeaderData
            ),
        {
            onSuccess: (res) => {
                console.log(res)
                setHealthProductSuggestion(res)
            },
            onError: (error: AxiosError) => {
                console.log(error)
            },
        }
    )

    return { healthProductSuggestion, customProductSuggestion }
}
