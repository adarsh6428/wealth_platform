import { useMutation } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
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

    const quotationId = currentQuotationId ?? completeResp?.quotationId
    interface ISaveApplication {
        id: number
        proposaluniqueid: Nullable<string>
        quotationid: string
        customerid: Nullable<string>
        partnerappno: string
        partnerstatus: string
        ispaymentdone: number
        ispivcdone: number
        ispfsubmitted: number
        isdocumentuploaded: number
        isspapproved: number
        isotpverified: number
        ismedicalappt: number
        isjourneycompleted: number
        isonlinemandatedone: number
        agentid: Nullable<string>
        status: string
        updatedate: null
        createdby: null
        createddate: string
        updatedby: null
        isdeleted: boolean
    }
    const navigate = useNavigate()
    const { customerId } = useParams()
    const [searchParams] = useSearchParams()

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

    const postSaveApplication = useMutation(
        ['postSaveApplication'],
        () =>
            authAxios.post(
                getApiUrl('postSaveApplication', {
                    // quotationId: generatedBI?.quotationId ?? '',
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
                    `/${customerId}/proposal-form/${proposalId}?productId=${searchParams.get('productID')}&quotationId=${quotationId}`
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
