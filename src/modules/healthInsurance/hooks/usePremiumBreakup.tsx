import { AxiosError, AxiosResponse } from 'axios'
import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import {
    IFinalPremium,
    IHealthApiSetObjectState,
    IProductSuggestionsData,
    ISaveApplication,
    Nullable,
} from 'src/utilities'
// import { useHealthApiRequest } from './useHealthData'

interface ICompleteResp {
    quotationId: string
    statusCode: number
    errorMessage: string
    card: IProductSuggestionsData[]
}

export const usePremiumBreakup = ({
    formData,
    quotationPremiumData,
    currentQuotationId,
}: {
    formData: IHealthApiSetObjectState
    quotationPremiumData: Nullable<IFinalPremium[]>
    currentQuotationId: Nullable<string>
}) => {
    const navigate = useNavigate()
    const { customerId } = useParams()
    const [searchParams, setSearchParams] = useSearchParams()
    const [healthProductDataList, setHealthProductDataList] =
        useState<Nullable<IProductSuggestionsData[]>>(null)
    const [completeResp, setCompleteResp] =
        useState<Nullable<ICompleteResp>>(null)

    // console.log(currentQuotationId, formData)

    const generateQuoteInitialData = currentQuotationId
        ? ({} as IHealthApiSetObjectState)
        : formData

    // Generate the Quotation ID
    const customProductSuggestion = useQuery(
        ['healthGetProductSuggestion1'], // keep it unique
        (): Promise<AxiosResponse> =>
            authAxios.post(
                getApiUrl('healthGetProductSuggestion'),
                generateQuoteInitialData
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
                setCompleteResp(res.data.response)

                // setSearchParams({)
                searchParams.delete('suggestionCode')

                searchParams.set('quotationId', res.data.response?.quotationId)
                setSearchParams(searchParams)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
            enabled:
                !!generateQuoteInitialData &&
                Object.keys(generateQuoteInitialData).length !== 0 &&
                generateQuoteInitialData?.InsuredDetails?.length !== 0 &&
                generateQuoteInitialData?.PolicyDetails?.length !== 0,
        }
    )

    const quotationId = currentQuotationId ?? completeResp?.quotationId

    const premiumData = currentQuotationId
        ? quotationPremiumData
        : healthProductDataList?.[0].finalPremiumTable
    const filteredData =
        premiumData
            ?.filter((item) => item.value !== 0)
            ?.filter((item) => item.Section !== 'NotToDisplay') ?? []

    // Product
    const premiumTableData = {
        productData:
            filteredData.filter((item) => item.Section === 'Product') ?? [],
        taxData: filteredData.filter((item) => item.Section === 'Tax') ?? [],
        riderData:
            filteredData.filter((item) => item.Section === 'Rider') ?? [],
        addonsData:
            filteredData.filter((item) => item.Section === 'AddOns') ?? [],
    }

    const calculateTotal = (filteredData: { value: number }[]) => {
        let total = 0
        filteredData.forEach((item) => {
            total += item.value
        })
        return total
    }

    // Get total value
    const totalValue = calculateTotal(filteredData)

    // Get the proposalId
    const postSaveApplication = useMutation(
        ['postSaveApplication'],
        () =>
            authAxios.post(
                getApiUrl('postSaveApplication', {
                    quotationId: quotationId ?? '',
                })
            ),
        {
            onError: (err) => console.error(err),
        }
    )

    const handleQuatation = () => {
        postSaveApplication.mutate(undefined, {
            onSuccess: (res) => {
                const response = res.data?.response as ISaveApplication[]
                const proposalId = response?.find(
                    ({ proposaluniqueid }) => !!proposaluniqueid
                )?.proposaluniqueid
                if (!proposalId) return
                navigate(
                    `/${customerId}/health-insurance/proposal-form/${proposalId}?productId=${searchParams.get('productID')}&quotationId=${quotationId}`
                )
            },
        })
    }

    const isQuotaionRedirectLoading = postSaveApplication.isLoading

    return {
        isQuotaionRedirectLoading,
        premiumTableData,
        isApiLoading:
            customProductSuggestion.isFetching ||
            customProductSuggestion.isLoading,
        handleQuatation,
        quotationId,
        totalValue,
    }
}
