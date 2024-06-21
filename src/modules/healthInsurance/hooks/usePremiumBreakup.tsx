import { useNavigate, useParams } from 'react-router-dom'
import {
    IFinalPremium,
    IHealthApiSetObjectState,
    Nullable,
} from 'src/utilities'
import { useHealthApiRequest } from './useHealthData'

export const usePremiumBreakup = ({
    formData,
    quotationPremiumData,
    // isSameQuotation,
    currentQuotationId,
}: {
    formData: IHealthApiSetObjectState
    quotationPremiumData: Nullable<IFinalPremium[]>
    // isSameQuotation: boolean
    currentQuotationId: Nullable<string>
}) => {
    const { completeResp, healthProductDataList, customProductSuggestion } =
        useHealthApiRequest(
            currentQuotationId ? ({} as IHealthApiSetObjectState) : formData
        )

    const quotationId = completeResp?.quotationId

    const navigate = useNavigate()
    const { customerId, proposalId } = useParams()

    const premiumData = currentQuotationId
        ? quotationPremiumData
        : healthProductDataList?.[0].finalPremiumTable
    const filteredData =
        premiumData
            ?.filter((item) => item.Value !== 0)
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

    const calculateTotal = (filteredData: { Value: number }[]) => {
        let total = 0
        filteredData.forEach((item) => {
            total += item.Value
        })
        return total
    }

    // Get total value
    const totalValue = calculateTotal(filteredData)

    const handleQuatation = () => {
        // TODO: Navigate?
        console.log(quotationId)
        navigate(`/${customerId}/proposal-form/${proposalId}`)
    }

    return {
        premiumTableData,
        isApiLoading:
            customProductSuggestion.isFetching ||
            customProductSuggestion.isLoading,
        handleQuatation,
        quotationId,
        totalValue,
    }
}
