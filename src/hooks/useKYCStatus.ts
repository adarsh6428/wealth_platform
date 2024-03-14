import { useMutation } from 'react-query'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'

interface KraStatus {
    statusAsOn: string
    pan: string
    kycHolderName: string | null
    kycFlag: string
    esignFlag: string
    ipvFlag: string
    ckycID: string
}

interface AdditionalDetail {
    dateOfUpload: string
    status: string
    statusDescription: string
    statusDate: string
    dateOfModification: string
    modifyStatus: string
    modifyHoldReasons: string
    missingFieldStatus: string
    missingFieldDescription: string
    kraName: string
}

interface KYCStatus {
    requestId: string
    result: {
        kraStatus: KraStatus
        additionalDetails: AdditionalDetail[]
    }
    statusCode: number
    clientData: {
        caseId: string
    }
    status: null
}

export const useKYCStatus = () => {
    const { customerId } = useParams()
    const { isLoading, mutate } = useMutation(['getKYCStatus'], () =>
        authAxios.get(
            getApiUrl('getKYCStatus', {
                customerId: customerId ?? '',
            })
        )
    )
    const handleVerifyKYCStatus = async (
        e: React.MouseEvent<HTMLDivElement | HTMLAnchorElement, MouseEvent>,
        productLink: string
    ) => {
        e.preventDefault()
        mutate(undefined, {
            onSuccess: (data) => {
                const res = data.data.response as KYCStatus
                const statusKra = res.result?.additionalDetails.some(
                    (ele: { status: string }) =>
                        ele.status === '02' || ele.status === '07'
                )
                if (statusKra) {
                    window.location.href = productLink // Navigate if KYC is verified
                } else {
                    toast.warn(
                        `PAN ${res.result?.kraStatus?.pan ? res.result?.kraStatus?.pan : ''} is not KRA KYC Verified.`
                    )
                }
            },
        })
    }
    return { handleVerifyKYCStatus, isApiFetching: isLoading }
}
