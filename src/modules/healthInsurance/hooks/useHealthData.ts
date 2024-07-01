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
    const { apiHealthData } = useHealthContext()
    const [healthProductDataList, setHealthProductDataList] =
        useState<Nullable<IProductSuggestionsData[]>>(null)
    const [completeResp, setCompleteResp] =
        useState<Nullable<ICompleteResp>>(null)

    const customProductSuggestion = useQuery(
        ['healthGetProductSuggestion', apiHealthData],
        (): Promise<AxiosResponse> =>
            authAxios.post(getApiUrl('healthGetProductSuggestion'), apiObj),
        {
            onSuccess: (res) => {
                const cardsData = res.data.response.card
                // console.log(cardsData)

                const filteredCardsData =
                    cardsData.filter(
                        (card: { status: string }) => card.status === 'Success'
                    ) ?? []

                const parsedCardsData = filteredCardsData.map(
                    (card: { finalPremiumTable: string; params: string }) => ({
                        ...card,
                        finalPremiumTable: JSON.parse(card.finalPremiumTable),
                        params:
                            card.params !== null
                                ? (JSON.parse(
                                      card.params
                                  ) as IHealthApiSetObjectState)
                                : null,
                    })
                )

                // console.log(parsedCardsData)

                setHealthProductDataList(parsedCardsData)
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
            enabled: !!productID && productID.length > 0,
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
                // TODO: test the API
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
                        key: item.key,
                        value: item.value,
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
                                insuredInputsToHold.includes(item.key ?? '')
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

                // console.log(apiObj) // Need API key here on the response
                setQuotationData(apiObj)
            },
            enabled: !!quotationId && quotationId !== 'null',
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
