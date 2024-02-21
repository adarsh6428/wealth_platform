import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'

export const useKYCStatus = () => {
    const { customerId } = useParams()
    const { data, isFetching } = useQuery({
        queryKey: ['getKYCStatus', customerId],
        queryFn: () =>
            authAxios.get(
                getApiUrl('getKYCStatus', {
                    customerId: customerId ?? '',
                })
            ),
        enabled: !!customerId,
        select: (data) => data.data,
    })
    const handleVerifyKYCStatus = (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
    ) => {
        if (!data?.response?.result?.kraStatus) {
            toast.warn('Not eligible to buy Mutual Funds')
            e.preventDefault()
        }
    }
    return { handleVerifyKYCStatus, isApiFetching: isFetching }
}
