import { useMutation } from 'react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { ISaveApplication } from 'src/utilities'

export const usePremiumBreakup = ({
    quotationId,
    productID,
}: {
    quotationId: string
    productID: string
}) => {
    const navigate = useNavigate()
    const { customerId } = useParams()
    const [searchParams] = useSearchParams()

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

    const handlePayNow = () => {
        navigate(
            `/${customerId}/health-insurance/products/${productID}/pay-premium/${quotationId}`
        )
    }

    const handlePayLater = () => {
        postSaveApplication.mutate(undefined, {
            onSuccess: (res) => {
                const response = res.data?.response as ISaveApplication[]
                const proposalId = response?.find(
                    ({ proposaluniqueid }) => !!proposaluniqueid
                )?.proposaluniqueid
                if (!proposalId) return
                navigate(
                    `/${customerId}/proposal-form/${proposalId}?productId=${productID}&quotationId=${quotationId}`
                )
            },
        })
    }

    const isQuotaionRedirectLoading = postSaveApplication.isLoading

    return {
        isQuotaionRedirectLoading,
        handlePayLater,
        handlePayNow,
    }
}
