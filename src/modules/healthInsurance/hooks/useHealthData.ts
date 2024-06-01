import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useLocation } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useHealthContext } from 'src/providers'

export const useHealthApiRequest = () => {
    const {
        apiHealthData,
        healthProductSuggestionList,
        setHealthProductSuggestionList,
        // setHealthFeaturesPreferencesList,
    } = useHealthContext()

    const customProductSuggestion = useQuery(
        ['healthGetProductSuggestion'],
        (): Promise<AxiosResponse> =>
            authAxios.post(
                getApiUrl('healthGetProductSuggestion'),
                apiHealthData
            ),
        {
            onSuccess: (res) => {
                setHealthProductSuggestionList(res.data.response.card)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: (apiHealthData?.InsuredDetails.length ?? 0) > 0,
        }
    )

    // TODO: Move the Card state to health provider
    // TODO: Cors Error

    const getProductFeaturesList = useQuery(
        ['getProductFeaturesList'],
        () => authAxios.get(getApiUrl('getProductFeaturesList')),
        {
            onSuccess: (res) => {
                // setHealthFeaturesPreferencesList(res.data.response)
                console.log(res)
            },
        }
    )

    return {
        healthProductSuggestionList,
        customProductSuggestion,
        getProductFeaturesList,
        // healthFeaturesPreferencesList,
    }
}

export const useCustomHealthProductRequest = () => {
    const { apiHealthData } = useHealthContext()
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
                        APIKey: apiHealthData?.APIKey,
                    },
                }
            ),

        {
            onSuccess: (res) => {
                setHealthProductInput(res.data)
            },
            onError: (err: AxiosError) => {
                console.log(err)
            },
        }
    )

    return { healthProductInput, customHealthProductRequest }
}
