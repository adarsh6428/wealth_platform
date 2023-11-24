import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { IFilterOptions, IFundDetails } from 'src/utilities'

export const useFilterFunds = (filterOptions?: IFilterOptions) => {
    const [searchParam] = useSearchParams()
    const { funds } = useMutualFundsContext()

    const amcFilterOptions = Array.from(
        new Set(funds?.map((fund) => fund.providerCompanyName))
    ).map((providerCompanyName) => ({
        label: providerCompanyName,
        value: providerCompanyName,
    }))

    const ratingOptions = Array.from(
        new Set(funds?.map((fund) => fund.ratingOverall))
    ).map((ratingOverall) => ({
        label: `${ratingOverall} Star`,
        value: ratingOverall,
    }))

    const riskOptions = Array.from(
        new Set(funds?.map((fund) => fund.indianRiskLevel))
    ).map((indianRiskLevel) => ({
        label: indianRiskLevel,
        value: indianRiskLevel,
    }))

    const categoryOptions = Array.from(
        new Set(funds?.map((fund) => fund.broadCategoryGroup))
    ).map((broadCategoryGroup) => ({
        label: broadCategoryGroup,
        value: broadCategoryGroup,
    }))

    const subCategoryOptions = useMemo(
        () =>
            Array.from(
                new Set(
                    funds
                        ?.filter(
                            (fund) =>
                                filterOptions?.Category?.includes(
                                    fund.broadCategoryGroup
                                )
                        )
                        ?.map((fund) => ({
                            label: fund.fundLevelCategoryName,
                            value: fund.fundLevelCategoryName,
                        }))
                )
            ),
        [filterOptions, funds]
    )

    const filteredFunds: IFundDetails[] = useMemo(() => {
        const searchBy = searchParam.get('search') ?? ''
        const category = (searchParam.get('Category') || undefined)?.split(',')
        const subCategory =
            subCategoryOptions?.filter(
                (values) =>
                    searchParam.get('subCategory')?.includes(values.value)
            ) || []
        const risk =
            (searchParam.get('risk') || undefined)?.split(',') ?? undefined
        const rating =
            (searchParam.get('rating') || undefined)?.split(',') ?? undefined
        const AMC =
            amcFilterOptions?.filter(
                (values) => searchParam.get('AMC')?.includes(values.value)
            ) || []
        const sortBy = searchParam.get('sortBy') ?? undefined

        const filteredData = funds?.filter((fund) => {
            const searchFilter =
                !searchBy ||
                fund.fundName.toLowerCase().includes(searchBy.toLowerCase())
            const categoryFilter =
                !category?.length || category?.includes(fund.broadCategoryGroup)
            const subCategoryFilter =
                !subCategory?.length ||
                !category?.length ||
                subCategory
                    ?.map((subCategory) => subCategory.value)
                    .includes(fund.fundLevelCategoryName)
            const riskFilter =
                !risk?.length || risk?.includes(fund.indianRiskLevel)
            const ratingFilter =
                !rating?.length || rating?.includes(fund.ratingOverall)
            const amcFilter =
                !AMC?.length ||
                AMC?.map((amc) => amc.value).includes(fund.providerCompanyName)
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

            return (
                searchFilter &&
                categoryFilter &&
                riskFilter &&
                ratingFilter &&
                amcFilter &&
                subCategoryFilter &&
                sortedData
            )
        })
        return filteredData
    }, [amcFilterOptions, funds, searchParam, subCategoryOptions])

    return {
        filteredFunds,
        amcFilterOptions,
        ratingOptions,
        riskOptions,
        categoryOptions,
        subCategoryOptions,
    }
}
