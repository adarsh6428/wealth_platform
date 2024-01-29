import { AxiosResponse } from 'axios'
import { useMemo, useState } from 'react'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { Nullable } from 'src/utilities'

interface IMasterFilters {
    mfCategories: {
        broadcategorygroup: string
        fundlevelcategoryname: string
    }[]
    risks: string[]
    ratings: number[]
    amcs: string[]
}

export const useFilterFunds = ({
    handleParamsOnApplyFilter,
}: {
    handleParamsOnApplyFilter: () => void
}) => {
    const [searchParam] = useSearchParams()
    const { setFunds, filterOptions } = useMutualFundsContext()
    const [filterMasters, setFilterMasters] =
        useState<Nullable<IMasterFilters>>(null)

    const getMFMasterFilters = useQuery(
        ['getMFMasterFilters'],
        (): Promise<AxiosResponse> =>
            authAxios.get(getApiUrl('getMFMasterFilters')),
        {
            onSuccess: (res) => {
                const resData: IMasterFilters = res.data.response
                setFilterMasters({
                    ...resData,
                    ratings: resData.ratings?.filter((rating) => !!rating),
                    risks: resData.risks?.filter((risk) => !!risk),
                })
            },
            onError: (err) => console.log(err),
            enabled: filterMasters === null,
        }
    )

    const {
        amcFilterOptions,
        ratingOptions,
        riskOptions,
        categoryOptions,
        subCategoryOptions,
    } = useMemo(() => {
        const amcFilterOptions = Array.from(
            new Set(
                filterMasters?.amcs?.map((amc) => ({ label: amc, value: amc }))
            )
        )

        const ratingOptions = Array.from(
            new Set(
                filterMasters?.ratings.map((rating) => ({
                    label: rating === null ? 'Not Rated' : `${rating} Star`,
                    value: rating === null ? 'null' : Number(rating),
                }))
            )
        )

        const riskOptions = Array.from(
            new Set(
                filterMasters?.risks.map((risk) => ({
                    label: risk === null ? 'None' : risk,
                    value: risk === null ? 'null' : risk,
                }))
            )
        )

        const categoryOptions = Array.from(
            new Set(
                filterMasters?.mfCategories.map((category) => ({
                    label: category.broadcategorygroup,
                    value: category.broadcategorygroup,
                }))
            )
        ).reduce<{ label: string; value: string }[]>(
            (acc, curr) =>
                acc.some((item) => item.value === curr.value)
                    ? acc
                    : [...acc, curr],
            []
        )

        const subCategoryOptions = Array.from(
            new Set(
                filterMasters?.mfCategories
                    .filter(
                        (fund) =>
                            filterOptions?.Category?.includes(
                                fund.broadcategorygroup
                            )
                    )
                    ?.map((fund) => ({
                        label: fund.fundlevelcategoryname,
                        value: fund.fundlevelcategoryname,
                    }))
            )
        )
        return {
            amcFilterOptions,
            ratingOptions,
            riskOptions,
            categoryOptions,
            subCategoryOptions,
        }
    }, [
        filterMasters?.amcs,
        filterMasters?.mfCategories,
        filterMasters?.ratings,
        filterMasters?.risks,
        filterOptions?.Category,
    ])

    // Logic for filtering funds on client side

    // const filteredFunds: IFundDetails[] = useMemo(() => {
    //     const searchBy = searchParam.get('search') ?? ''
    //     const category = (searchParam.get('Category') || undefined)?.split(',')
    //     const subCategory =
    //         subCategoryOptions?.filter(
    //             (values) =>
    //                 searchParam.get('subCategory')?.includes(values.value)
    //         ) || []
    //     const risk =
    //         (searchParam.get('risk') || undefined)?.split(',') ?? undefined
    //     const rating =
    //         (searchParam.get('rating') || undefined)?.split(',') ?? undefined
    //     const AMC =
    //         amcFilterOptions?.filter(
    //             (values) => searchParam.get('AMC')?.includes(values.value)
    //         ) || []
    //     const sortBy = searchParam.get('sortBy') ?? undefined

    //     const filteredData = funds?.filter((fund) => {
    //         const searchFilter =
    //             !searchBy ||
    //             fund.fundName.toLowerCase().includes(searchBy.toLowerCase())
    //         const categoryFilter =
    //             !category?.length || category?.includes(fund.broadCategoryGroup)
    //         const subCategoryFilter =
    //             !subCategory?.length ||
    //             !category?.length ||
    //             subCategory
    //                 ?.map((subCategory) => subCategory.value)
    //                 .includes(fund.fundLevelCategoryName)
    //         const riskFilter =
    //             !risk?.length || risk?.includes(fund.indianRiskLevel)
    //         const ratingFilter =
    //             !rating?.length || rating?.includes(fund.ratingOverall)
    //         const amcFilter =
    //             !AMC?.length ||
    //             AMC?.map((amc) => amc.value).includes(fund.providerCompanyName)
    //         const sortedData: IFundDetails[] =
    //             sortBy === 'ratings'
    //                 ? funds.sort(
    //                       (fund1: IFundDetails, fund2: IFundDetails) =>
    //                           Number(fund2.ratingOverall) -
    //                           Number(fund1.ratingOverall)
    //                   )
    //                 : sortBy === 'returns'
    //                 ? funds.sort(
    //                       (fund1: IFundDetails, fund2: IFundDetails) =>
    //                           Number(fund2.return1Yr) - Number(fund1.return1Yr)
    //                   )
    //                 : funds

    //         return (
    //             searchFilter &&
    //             categoryFilter &&
    //             riskFilter &&
    //             ratingFilter &&
    //             amcFilter &&
    //             subCategoryFilter &&
    //             sortedData
    //         )
    //     })
    //     return filteredData
    // }, [amcFilterOptions, funds, searchParam, subCategoryOptions])

    // const applyMFFilters = useMutation(
    //     ['applyMFFilters'],
    //     (data: IMFFiltersRequest) =>
    //         authAxios.post(getApiUrl('applyMFFilters'), data),
    //     {
    //         onSuccess: (res) => {
    //             const resData: IFundDetails[] = res.data.response
    //             setFunds(resData)
    //         },
    //         onError: (err) => console.log(err),
    //     }
    // )

    const applyFilters = () => {
        // applyMFFilters.mutate({
        //     categories: filterOptions?.Category || [],
        //     subCategories:
        //         filterOptions?.subCategory?.map(
        //             (subCategory) => subCategory.value as string
        //         ) || [],
        //     risks: filterOptions?.risk || [],
        //     ratings: filterOptions?.rating || [],
        //     amcs: filterOptions?.AMC?.map((amc) => amc.value as string) || [],
        // })
        handleParamsOnApplyFilter()
    }

    return {
        amcFilterOptions,
        ratingOptions,
        riskOptions,
        categoryOptions,
        subCategoryOptions,
        applyFilters,
    }
}
