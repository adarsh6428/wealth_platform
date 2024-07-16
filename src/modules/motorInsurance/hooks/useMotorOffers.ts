export const useMotorOffers = () => {
    // copyied from file useFilterFunds
    // const [searchParam] = useSearchParams()
    // const { setFunds, filterOptions } = useMutualFundsContext()
    // const [filterMasters, setFilterMasters] =
    //     useState<Nullable<IMasterFilters>>(null)
    // const getMFMasterFilters = useQuery(
    //     ['getMFMasterFilters'],
    //     (): Promise<AxiosResponse> =>
    //         authAxios.get(getApiUrl('getMFMasterFilters')),
    //     {
    //         onSuccess: (res) => {
    //             const resData: IMasterFilters = res.data.response
    //             setFilterMasters({
    //                 ...resData,
    //                 ratings: resData.ratings?.filter((rating) => !!rating),
    //                 risks: resData.risks?.filter((risk) => !!risk),
    //             })
    //         },
    //         onError: (err) => console.log(err),
    //         enabled: filterMasters === null,
    //     }
    // )
    // const {
    //     amcFilterOptions,
    //     ratingOptions,
    //     riskOptions,
    //     categoryOptions,
    //     subCategoryOptions,
    // } = useMemo(() => {
    //     const amcFilterOptions = Array.from(
    //         new Set(
    //             filterMasters?.amcs?.map((amc) => ({ label: amc, value: amc }))
    //         )
    //     )
    //     const ratingOptions = Array.from(
    //         new Set(
    //             filterMasters?.ratings.map((rating) => ({
    //                 label: rating === null ? 'Not Rated' : `${rating} Star`,
    //                 value: rating === null ? 'null' : Number(rating),
    //             }))
    //         )
    //     )
    //     const riskOptions = Array.from(
    //         new Set(
    //             filterMasters?.risks.map((risk) => ({
    //                 label: risk === null ? 'None' : risk,
    //                 value: risk === null ? 'null' : risk,
    //             }))
    //         )
    //     )
    //     const categoryOptions = Array.from(
    //         new Set(
    //             filterMasters?.mfCategories.map((category) => ({
    //                 label: category.broadcategorygroup,
    //                 value: category.broadcategorygroup,
    //             }))
    //         )
    //     ).reduce<{ label: string; value: string }[]>(
    //         (acc, curr) =>
    //             acc.some((item) => item.value === curr.value)
    //                 ? acc
    //                 : [...acc, curr],
    //         []
    //     )
    //     const subCategoryOptions = Array.from(
    //         new Set(
    //             filterMasters?.mfCategories
    //                 .filter((fund) =>
    //                     filterOptions?.Category?.includes(
    //                         fund.broadcategorygroup
    //                     )
    //                 )
    //                 ?.map((fund) => ({
    //                     label: fund.fundlevelcategoryname,
    //                     value: fund.fundlevelcategoryname,
    //                 }))
    //         )
    //     )
    //     return {
    //         amcFilterOptions,
    //         ratingOptions,
    //         riskOptions,
    //         categoryOptions,
    //         subCategoryOptions,
    //     }
    // }, [
    //     filterMasters?.amcs,
    //     filterMasters?.mfCategories,
    //     filterMasters?.ratings,
    //     filterMasters?.risks,
    //     filterOptions?.Category,
    // ])
    // const applyFilters = () => {
    //     handleParamsOnApplyFilter()
    // }
    // return {
    //     amcFilterOptions,
    //     ratingOptions,
    //     riskOptions,
    //     categoryOptions,
    //     subCategoryOptions,
    //     applyFilters,
    // }
}
