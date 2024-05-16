import { useMutation } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useLifeInsuranceQuotationContext } from 'src/providers'

export const useGenerateProposalForm = () => {
    const { generatedBI } = useLifeInsuranceQuotationContext()
    const postSaveApplication = useMutation(
        ['postSaveApplication'],
        () =>
            authAxios.post(
                getApiUrl('postSaveApplication', {
                    quotationId: generatedBI?.quotationId ?? '',
                })
            ),
        {
            onError: (err) => console.error(err),
        }
    )
    return { postSaveApplication }
}
