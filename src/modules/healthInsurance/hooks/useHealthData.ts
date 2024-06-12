import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useHealthContext } from 'src/providers'
import {
    IProductInputApiMaster,
    IProductSuggestionsData,
    Nullable,
} from 'src/utilities'

export const useHealthApiRequest = () => {
    // TODO: Reset apiHealthData on the API call
    const { apiHealthData, setSelectedProductData } = useHealthContext()
    // const updateHealthObject = useHealthApiValues()
    // const { healthInitialApiObject } = useHealthInitialApiObject()
    const [healthProductSuggestionList, setHealthProductSuggestionList] =
        useState<Nullable<IProductSuggestionsData[]>>(null)

    const keysToHold = [
        '@RECOTYPE',
        '@COVERAGETYPE',
        '@PED',
        '@IS_INDIAN_NATIONAL',
        '@FREEZEDATE',
        '@PINCODE',
        '@INSURANCETYPE',
        '@AGENT_ID',
        '@CUSTOMER_ID',
        '@PR_SA',
    ]
    const updatedPolicyDetails =
        apiHealthData?.PolicyDetails.filter((item) =>
            keysToHold.includes(item.key)
        ) ?? []

    const defaultApiHealthData = {
        ...apiHealthData,
        PolicyDetails: updatedPolicyDetails,
    }

    const customProductSuggestion = useQuery(
        ['healthGetProductSuggestion', defaultApiHealthData],
        (): Promise<AxiosResponse> =>
            authAxios.post(
                getApiUrl('healthGetProductSuggestion'),
                defaultApiHealthData // To call the default data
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
                setSelectedProductData(null)
                // TODO: reset the data
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled: (apiHealthData?.InsuredDetails.length ?? 0) > 0,
        }
    )

    return {
        healthProductSuggestionList,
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
