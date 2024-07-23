import { AxiosResponse } from 'axios'
import { useMemo } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore, useMutualFundsContext } from 'src/providers'
import { IFundDetails, Nullable } from 'src/utilities'
import { useMFFilterParams } from '.'

export interface IMFFiltersRequest {
    categories: (string | null)[]
    subCategories: (string | null)[]
    risks: (string | null)[]
    ratings: (number | string | null)[]
    amcs: (string | null)[]
    bseSchemeCode?: string
    isSTPAllowed?: boolean
    isSwitchAllowed?: boolean
    amount?: number
    noOfInstallments?: number
    frequency?: string
    date?: Nullable<string>
    customerId: string
    addedBy: string
}

export interface IProductSuggestionLog {
    productSuggestionLogId: number
    selectedProductId: string
    updateby: string
}

export const useSuggestedFunds = (
    setLimit: React.Dispatch<React.SetStateAction<number>>
) => {
    const [searchParam] = useSearchParams()
    const {
        funds,
        filterOptions,
        setFunds,
        productRecommendationId,
        setProductRecommendationId,
    } = useMutualFundsContext()
    const filters = useMFFilterParams()
    const { customerId } = useParams()
    const { loggedInData: userLoggedInData } = useLoginStore()

    const applyMFFilters = useQuery(
        ['mfSkipRecommendation', filters],
        (): Promise<AxiosResponse> => {
            const data: IMFFiltersRequest = {
                categories: filterOptions?.Category || [],
                subCategories:
                    filterOptions?.subCategory?.map(
                        (subCategory) => subCategory.value as string
                    ) || [],
                risks:
                    filterOptions?.risk?.map((risk) => {
                        if (risk === 'null') {
                            return null
                        }
                        return risk
                    }) || [],
                ratings:
                    filterOptions?.rating?.map((rating) => {
                        if (rating === 'null') {
                            return null
                        }
                        return rating.toString()
                    }) || [],
                amcs:
                    filterOptions?.AMC?.map((amc) => amc.value as string) || [],
                customerId: customerId ?? '',
                addedBy: userLoggedInData?.userid ?? '',
            }
            setLimit(20)
            return authAxios.post(getApiUrl('mfSkipRecommendation'), data)
        },
        {
            onSuccess: (res) => {
                const resData = res.data.response
                setFunds(resData.mFRecommendations)
                setProductRecommendationId(resData.productSuggestionLogId)
            },
            onError: (err) => console.log(err),
            enabled: !searchParam.get('recommended'),
        }
    )

    const filteredFunds = useMemo(() => {
        const searchBy = searchParam.get('search')
        const sortBy = searchParam.get('sortBy') ?? 'returns'
        if (searchBy === null && !sortBy) return funds

        const searchFilteredData = funds?.filter((fund) => {
            const searchFilter =
                !searchBy ||
                fund.fundName.toLowerCase().includes(searchBy.toLowerCase())
            return searchFilter
        })
        if (!sortBy) return searchFilteredData

        const sortedData: IFundDetails[] =
            sortBy === 'ratings'
                ? searchFilteredData
                      .slice()
                      .sort(
                          (fund1: IFundDetails, fund2: IFundDetails) =>
                              Number(fund2.ratingOverall) -
                              Number(fund1.ratingOverall)
                      )
                : sortBy === 'returns'
                  ? searchFilteredData
                        .slice()
                        .sort(
                            (fund1: IFundDetails, fund2: IFundDetails) =>
                                Number(fund2.return1Yr) -
                                Number(fund1.return1Yr)
                        )
                  : funds
        return sortedData
    }, [funds, searchParam])

    const updateProductSuggestionsLog = useMutation(
        ['updateProductSuggestionLog'],
        (values: IProductSuggestionLog) =>
            authAxios.put(getApiUrl('updateProductSuggestionLog'), values)
    )

    return {
        filteredFunds,
        applyMFFilters,
        productRecommendationId,
        updateProductSuggestionsLog,
    }
}
