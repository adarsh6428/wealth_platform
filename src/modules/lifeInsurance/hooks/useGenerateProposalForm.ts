import { useMutation } from 'react-query'
import { useLocation, useParams, useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useLifeInsuranceQuotationContext } from 'src/providers'

export const useGenerateProposalForm = () => {
    const { generatedBI } = useLifeInsuranceQuotationContext()
    const [searchParams] = useSearchParams()
    const { quotationId } = useParams()
    const quotationIdFromQuery = searchParams.get('quotationId')
    const location = useLocation()
    const { offer } = location.state || {}
    const postSaveApplication = useMutation(
        ['postSaveApplication'],
        () =>
            authAxios.post(
                getApiUrl('postSaveApplication', {
                    // quotationId: generatedBI?.quotationId ?? '',
                    quotationId:
                        quotationId ??
                        offer?.quotationNo ??
                        generatedBI?.quotationId ??
                        quotationIdFromQuery ??
                        'quotationId',
                })
            ),
        {
            onError: (err) => console.error(err),
        }
    )
    return { postSaveApplication }
}
