import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useLocation } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { ApiSetObjectState, useHealthContext } from 'src/providers'
import { ProductSuggestionResponse } from 'src/utilities/types/healthInsurance.types'

export const useHealthApiRequest = () => {
    const { apiHeaderData } = useHealthContext()
    const [healthProductSuggestion, setHealthProductSuggestion] = useState<
        ProductSuggestionResponse['Card']
    >([])

    const [healthProductInput, setHealthProductInput] = useState()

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

    return {
        healthProductSuggestion,
        customProductSuggestion,
    }
}

export const useCustomHealthProductRequest = () => {
    const { apiHeaderData } = useHealthContext()
    const [healthProductInput, setHealthProductInput] = useState()

    const location = useLocation()
    const searchParams = new URLSearchParams(location.search)
    const productID = searchParams.get('productID')

    const customHealthProductRequest = useQuery(
        ['healthProductInput'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('healthProductInput', {
                    productID: productID ?? '',
                }),
                {
                    headers: {
                        APIKey: (apiHeaderData as ApiSetObjectState)?.APIKey,
                    },
                }
            ),

        {
            onSuccess: (res) => {
                console.log(res.data.response)
                setHealthProductInput(res.data)
            },
            onError: (err: AxiosError) => {
                console.log(err)
            },
        }
    )

    return { healthProductInput, customHealthProductRequest }
}
