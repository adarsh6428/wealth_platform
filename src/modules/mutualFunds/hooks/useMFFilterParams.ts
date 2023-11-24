import { useSearchParams } from 'react-router-dom'

export const useMFFilterParams = () => {
    const [searchParam, setSearchParam] = useSearchParams()
    const appliedFilters = {
        Category: searchParam.get('Category')?.split(',') || [],
        subCategory:
            searchParam
                .get('subCategory')
                ?.split(',')
                .map((subCategory) => ({
                    label: subCategory,
                    value: subCategory,
                })) || [],
        risk: searchParam.get('risk')
            ? searchParam.get('risk')?.split(',')
            : [],
        rating: searchParam.get('rating')
            ? searchParam
                  .get('rating')
                  ?.split(',')
                  .map((rating) => Number(rating))
            : [],
        AMC:
            searchParam
                .get('AMC')
                ?.split(',')
                .map((amc) => ({
                    label: amc,
                    value: amc,
                })) || [],
    }
    return { appliedFilters }
}
