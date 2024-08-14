import { useMutation } from 'react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { ISaveApplication } from 'src/utilities'

interface IusePremiumBreakup {
    quotationId: string
    productID: string
}

export const usePremiumBreakup = ({
    quotationId,
    productID,
}: IusePremiumBreakup) => {
    const navigate = useNavigate()
    const { customerId } = useParams()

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

    const handleRedirection = (arg: 'paynow' | 'paylater') => {
        postSaveApplication.mutate(undefined, {
            onSuccess: (res) => {
                const response = res.data?.response as ISaveApplication[]
                const proposalId = response?.find(
                    ({ proposaluniqueid }) => !!proposaluniqueid
                )?.proposaluniqueid
                if (!proposalId) return
                if (arg === 'paynow') {
                    navigate(
                        `/${customerId}/health-insurance/products/${productID}/pay-premium/${quotationId}/${proposalId}`
                    )
                }
                if (arg === 'paylater') {
                    navigate(
                        `/${customerId}/health-insurance/proposal-form/${proposalId}?productId=${productID}&quotationId=${quotationId}`
                    )
                }
            },
        })
    }

    const isQuotaionRedirectLoading = postSaveApplication.isLoading

    return {
        isQuotaionRedirectLoading,
        handleRedirection,
    }
}
