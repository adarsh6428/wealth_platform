import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useHealthContext } from 'src/providers'
import {
    IHealthApiSetObjectState,
    IProductInputApiMaster,
    IProductSuggestionsData,
    Nullable,
} from 'src/utilities'

interface ICompleteResp {
    quotationId: string
    statusCode: number
    errorMessage: string
    card: IProductSuggestionsData[]
}

export const useHealthApiRequest = (apiObj: IHealthApiSetObjectState) => {
    const { setSelectedProductData } = useHealthContext()
    const [healthProductDataList, setHealthProductDataList] =
        useState<Nullable<IProductSuggestionsData[]>>(null)
    const [completeResp, setCompleteResp] =
        useState<Nullable<ICompleteResp>>(null)

    const customProductSuggestion = useQuery(
        ['healthGetProductSuggestion'],
        (): Promise<AxiosResponse> =>
            authAxios.post(getApiUrl('healthGetProductSuggestion'), apiObj),
        {
            onSuccess: (res) => {
                const cardsData = res.data.response.card

                const parsedCardsData = cardsData.map(
                    (card: { finalPremiumTable: string }) => ({
                        ...card,
                        finalPremiumTable: JSON.parse(card.finalPremiumTable),
                    })
                )

                setHealthProductDataList(parsedCardsData)
                setSelectedProductData(null) // setSelectedProductData is deprecated to be removed
                setCompleteResp(res.data.response)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled:
                !!apiObj &&
                apiObj?.InsuredDetails.length !== 0 &&
                apiObj?.PolicyDetails.length !== 0,
        }
    )

    return {
        completeResp,
        healthProductDataList,
        customProductSuggestion,
    }
}

export const useCustomHealthProductRequest = (productID: string) => {
    // const { selectedProductData } = useHealthContext()
    const [healthProductInput, setHealthProductInput] =
        useState<Nullable<IProductInputApiMaster>>(null)

    const customHealthProductRequest = useQuery(
        ['healthProductInput'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('healthProductInput', {
                    productID,
                })
            ),

        {
            onSuccess: (res) => {
                const customInputsData = res.data.response.inputs.find(
                    (item: { key: number | undefined }) =>
                        item.key === parseInt(productID, 10)
                )
                const parseCustomInputsData = JSON.parse(
                    customInputsData.value ?? ''
                )
                setHealthProductInput(
                    parseCustomInputsData.Responce as IProductInputApiMaster
                )
                console.log(parseCustomInputsData.Responce)
            },
            onError: (err: AxiosError) => {
                console.log(err)
            },
            enabled: !!productID,
        }
    )

    return { healthProductInput, customHealthProductRequest }
}
