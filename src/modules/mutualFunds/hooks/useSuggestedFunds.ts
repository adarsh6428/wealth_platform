import { AxiosResponse } from 'axios'
import { useMemo } from 'react'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useMutualFundsContext } from 'src/providers'
import { IFundDetails } from 'src/utilities'
import { useMFFilterParams } from '.'

interface IMFFiltersRequest {
    categories: (string | null)[]
    subCategories: (string | null)[]
    risks: (string | null)[]
    ratings: (number | string | null)[]
    amcs: (string | null)[]
}

export const useSuggestedFunds = (
    setLimit: React.Dispatch<React.SetStateAction<number>>
) => {
    const [searchParam] = useSearchParams()
    const { funds, filterOptions, setFunds } = useMutualFundsContext()
    const filters = useMFFilterParams()

    const applyMFFilters = useQuery(
        ['applyMFFilters', filters],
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
            }
            setLimit(20)
            return authAxios.post(getApiUrl('applyMFFilters'), data)
        },
        {
            onSuccess: (res) => {
                const resData: IFundDetails[] = res.data.response
                setFunds(resData)
            },
            onError: (err) => console.log(err),
            enabled: !searchParam.get('recommended'),
        }
    )

    const filteredFunds = useMemo(() => {
        const searchBy = searchParam.get('search') ?? ''
        const sortBy = searchParam.get('sortBy') ?? undefined
        const filteredData = funds?.filter((fund) => {
            const searchFilter =
                !searchBy ||
                fund.fundName.toLowerCase().includes(searchBy.toLowerCase())
            const sortedData: IFundDetails[] =
                sortBy === 'ratings'
                    ? funds.sort(
                          (fund1: IFundDetails, fund2: IFundDetails) =>
                              Number(fund2.ratingOverall) -
                              Number(fund1.ratingOverall)
                      )
                    : sortBy === 'returns'
                    ? funds.sort(
                          (fund1: IFundDetails, fund2: IFundDetails) =>
                              Number(fund2.return1Yr) - Number(fund1.return1Yr)
                      )
                    : funds
            return searchFilter && sortedData
        })
        return filteredData
    }, [funds, searchParam])

    return { filteredFunds, applyMFFilters }
}
