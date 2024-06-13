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

export const useHealthApiRequest = (apiObj: IHealthApiSetObjectState) => {
    // TODO: Reset apiHealthData on the API call
    const { setSelectedProductData } = useHealthContext()
    // const updateHealthObject = useHealthApiValues()
    // const { healthInitialApiObject } = useHealthInitialApiObject()
    const [healthProductDataList, setHealthProductDataList] =
        useState<Nullable<IProductSuggestionsData[]>>(null)

    // const keysToHold = [
    //     '@RECOTYPE',
    //     '@COVERAGETYPE',
    //     '@PED',
    //     '@IS_INDIAN_NATIONAL',
    //     '@FREEZEDATE',
    //     '@PINCODE',
    //     '@INSURANCETYPE',
    //     '@AGENT_ID',
    //     '@CUSTOMER_ID',
    //     '@PR_SA',
    // ]
    // const updatedPolicyDetails =
    //     apiHealthData?.PolicyDetails.filter((item) =>
    //         keysToHold.includes(item.key)
    //     ) ?? []

    // const defaultApiHealthData = {
    //     ...apiHealthData,
    //     PolicyDetails: updatedPolicyDetails,
    // }

    // console.log(apiObj)
    // console.log(!!apiObj && !!apiObj?.InsuredDetails && !!apiObj?.PolicyDetails)

    const customProductSuggestion = useQuery(
        ['healthGetProductSuggestion'],
        (): Promise<AxiosResponse> =>
            authAxios.post(
                getApiUrl('healthGetProductSuggestion'),
                apiObj // To call the default data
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

                setHealthProductDataList(parsedCardsData)
                setSelectedProductData(null)
                // TODO: reset the data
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
        healthProductDataList,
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
