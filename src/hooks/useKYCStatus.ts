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
        let statusKra = false
        statusKra = data?.response?.result?.additionalDetails.some(
            (ele: { status: string }) =>
                ele.status === '02' || ele.status === '07'
        )
        if (!statusKra) {
            toast.warn(
                `PAN ${data?.response?.result?.kraStatus?.pan ? data?.response?.result?.kraStatus?.pan : ''} is not KRA KYC Verified.`
            )
            e.preventDefault()
        }
    }
    return { handleVerifyKYCStatus, isApiFetching: isFetching }
}
