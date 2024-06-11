import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useHealthContext } from 'src/providers'
import { IProductInputApiMaster, Nullable } from 'src/utilities'

export const useHealthApiRequest = () => {
    const { apiHealthData, setHealthProductSuggestionList } = useHealthContext()

    const customProductSuggestion = useQuery(
        ['healthGetProductSuggestion', apiHealthData],
        (): Promise<AxiosResponse> =>
            authAxios.post(
                getApiUrl('healthGetProductSuggestion'),
                apiHealthData
            ),
        {
            onSuccess: (res) => {
                const cardsData = res.data.response.card

                const parsedCardsData = cardsData.map(
                    (card: { finalPremiumTable: string }) => ({
                        ...card,
                        finalPremiumTable: JSON.parse(card.finalPremiumTable),
                    })
                )

                setHealthProductSuggestionList(parsedCardsData)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: (apiHealthData?.InsuredDetails.length ?? 0) > 0,
        }
    )

    // TODO: move to provider api call
    const manualCustomProductDetails = useMutation(
        ['healthGetProductSuggestion'],
        (data): Promise<AxiosResponse> =>
            authAxios.post(getApiUrl('healthGetProductSuggestion'), data)
    )

    return {
        customProductSuggestion,
    }
}

export const useCustomHealthProductRequest = () => {
    const { selectedProductData } = useHealthContext()
    const [healthProductInput, setHealthProductInput] =
        useState<Nullable<IProductInputApiMaster>>(null)

    const customHealthProductRequest = useQuery(
        ['healthProductInput'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('healthProductInput', {
                    productID: selectedProductData?.productID.toString() ?? '',
                })
            ),

        {
            onSuccess: (res) => {
                const customInputsData = res.data.response.inputs.find(
                    (item: { key: number | undefined }) =>
                        item.key === selectedProductData?.productID
                )
                const parseCustomInputsData = JSON.parse(
                    customInputsData.value ?? ''
                )
                setHealthProductInput(
                    parseCustomInputsData.Responce as IProductInputApiMaster
                )
            },
            onError: (err: AxiosError) => {
                console.log(err)
            },
            enabled: !!selectedProductData?.suggestionCode,
        }
    )

    return { healthProductInput, customHealthProductRequest }
}
