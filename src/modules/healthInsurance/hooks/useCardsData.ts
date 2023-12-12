import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useHealthContext } from 'src/providers'
import { ProductSuggestionResponse } from 'src/utilities/types/healthInsurance.types'

export const useHealthApiRequest = () => {
    const { apiHeaderData } = useHealthContext()
    const [healthProductSuggestion, setHealthProductSuggestion] = useState<
        ProductSuggestionResponse['Card']
    >([])

    const customProductSuggestion = useQuery(
        ['healthGetProductSuggestion'],
        (): Promise<AxiosResponse> =>
            authAxios.post(
                getApiUrl('healthGetProductSuggestion'),
                apiHeaderData
            ),
        {
            onSuccess: (res) => {
                setHealthProductSuggestion(res.data.Card)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
        }
    )

    return { healthProductSuggestion, customProductSuggestion }
}
