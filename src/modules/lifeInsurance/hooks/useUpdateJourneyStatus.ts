import { useMutation } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'

export const useUpdateJourneyStatus = () => {
    const updateJourneyStatusMutation = useMutation({
        mutationFn: (params: {
            proposalUniqueId: string
            stage: 'PYMT' | 'DOC' | 'PFSD' | 'JRNY'
            status: 'CMPL' | 'PEND' | 'NA'
        }) => authAxios.put(getApiUrl('updateJourneyStatus', params)),
        onSuccess: () => {
            toast.success('Journey status updated successfully')
        },
    })
    return updateJourneyStatusMutation
}
