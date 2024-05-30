import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { useLocation } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { IHealthApiSetObjectState, useHealthContext } from 'src/providers'
import { ProductSuggestionResponse } from 'src/utilities/types/healthInsurance.types'

export const useHealthApiRequest = () => {
    const { apiHealthData } = useHealthContext()
    const [healthProductSuggestion, setHealthProductSuggestion] = useState<
        ProductSuggestionResponse['Card']
    >([])

    const customProductSuggestion = useQuery(
        ['healthGetProductSuggestion'],
        (): Promise<AxiosResponse> =>
            authAxios.post(
                getApiUrl('healthGetProductSuggestion'),
                apiHealthData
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

    const [healthFeaturesPreferencesList, setHealthFeaturesPreferencesList] =
        useState('')
    const getProductFeaturesList = useQuery(
        ['getProductFeaturesList'],
        () => authAxios.get(getApiUrl('getProductFeaturesList')),
        {
            onSuccess: (res) => {
                console.log(res)
            },
        }
    )

    // const []

    return {
        healthProductSuggestion,
        customProductSuggestion,
        getProductFeaturesList,
        healthFeaturesPreferencesList,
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
                        APIKey: (apiHealthData as IHealthApiSetObjectState)
                            ?.APIKey,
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
