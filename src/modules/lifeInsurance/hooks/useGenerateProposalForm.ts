import { useMutation } from 'react-query'
import { useLocation, useParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useLifeInsuranceQuotationContext } from 'src/providers'

export const useGenerateProposalForm = () => {
    const { generatedBI } = useLifeInsuranceQuotationContext()

    const { quotationId } = useParams()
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
                        '',
                })
            ),
        {
            onError: (err) => console.error(err),
        }
    )
    return { postSaveApplication }
}
