import { IHealthApiSetObjectState } from 'src/utilities'
import { useHealthApiRequest } from './useHealthData'

export const usePremiumBreakup = ({
    formData,
}: {
    formData: IHealthApiSetObjectState
}) => {
    const { completeResp, healthProductDataList, customProductSuggestion } =
        useHealthApiRequest(formData)

    const quotationId = completeResp?.quotationId

    const premiumData = healthProductDataList?.[0].finalPremiumTable
    const filteredData = premiumData?.filter((item) => item.Value !== 0) ?? []
    console.log(premiumData, filteredData)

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

    const handleQuatation = () => {
        // TODO: Navigate?
        console.log(quotationId)
    }

    return {
        premiumTableData,
        isApiLoading:
            customProductSuggestion.isFetching ||
            customProductSuggestion.isLoading,
        handleQuatation,
        quotationId,
    }
}
