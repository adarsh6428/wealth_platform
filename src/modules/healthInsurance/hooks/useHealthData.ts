import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useHealthContext } from 'src/providers'
import {
    IFinalPremium,
    IHealthApiSetObjectState,
    IProductInputApiMaster,
    IProductSuggestionsData,
    Nullable,
} from 'src/utilities'
import { useHealthApiValues } from './useUpdateHealthObj'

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
                Object.keys(apiObj).length !== 0 &&
                apiObj?.InsuredDetails?.length !== 0 &&
                apiObj?.PolicyDetails?.length !== 0,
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
                // console.log(parseCustomInputsData.Responce)
            },
            onError: (err: AxiosError) => {
                console.log(err)
            },
            enabled: !!productID,
        }
    )

    return { healthProductInput, customHealthProductRequest }
}

export const useHealthQuotationData = (quotationId: string) => {
    const [quotationData, setQuotationData] =
        useState<Nullable<IHealthApiSetObjectState>>(null)
    const [quotationPremiumData, setQuotationPremiumData] =
        useState<Nullable<IFinalPremium[]>>(null)

    const updateHealthObject = useHealthApiValues()

    const getHealthQuotationData = useQuery(
        ['getAllBIValuesByQuotationId'],
        (): Promise<AxiosResponse> =>
            authAxios.get(
                getApiUrl('getAllBIValuesByQuotationId', {
                    quotationId,
                })
            ),
        {
            onSuccess: (res) => {
                const inputString: string =
                    res.data.response.quotationdetailList?.[0]?.inputstring
                const outputString: string =
                    res.data.response.quotationdetailList?.[0]?.outputstring
                const inputData: IHealthApiSetObjectState =
                    JSON.parse(inputString)
                const outputData: IFinalPremium[] = JSON.parse(outputString)
                setQuotationPremiumData(outputData)

                const updatedPolicyData = inputData.PolicyDetails.map(
                    (item) => ({
                        key: item.Key,
                        value: item.Value,
                    })
                )

                const insuredInputsToHold = [
                    '@INSUREDDOB',
                    '@INSUREDGENDER',
                    '@INSUREDCATEGORY',
                    '@INSUREDRELATIONSHIP',
                ]

                const filteredInsuredInputDetails =
                    inputData.InsuredDetails.map((insuredDetail) => ({
                        InsuredInputs: insuredDetail.InsuredInputs.filter(
                            (item) =>
                                insuredInputsToHold.includes(item.Key ?? '')
                        ),
                    }))

                updateHealthObject(
                    'InsuredDetails',
                    filteredInsuredInputDetails
                )

                const apiObj = {
                    ...inputData,
                    PolicyDetails: updatedPolicyData,
                    InsuredDetails: filteredInsuredInputDetails,
                } as IHealthApiSetObjectState

                setQuotationData(apiObj)
            },
            enabled: !!quotationId,
        }
    )

    return {
        quotationData,
        quotationPremiumData,
        isQuotationApiLoading:
            getHealthQuotationData.isLoading ||
            getHealthQuotationData.isFetching,
        // isQuotationFetched: getHealthQuotationData.isFetched,
    }
}
