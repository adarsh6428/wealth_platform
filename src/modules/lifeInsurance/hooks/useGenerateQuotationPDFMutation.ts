import { useMutation } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { handleDownloadFile } from 'src/utilities'

export const useGenerateQuotationPDFMutation = () => {
    const { mutate: generateQuotationPDF } = useMutation(
        ['generateQuotationPDF'],
        (quotationId: string) =>
            authAxios.post<{
                response: { docpath: string }[]
            }>(
                getApiUrl('generateQuotationPDF', {
                    quotationId,
                })
            ),
        {
            onSuccess: async ({ data }) => {
                const pdfUrl = data?.response[0]?.docpath
                if (!pdfUrl) {
                    toast.error('Failed to generate quotation PDF')
                    return
                }
                const blob = await fetch(pdfUrl).then((res) => res.blob())
                handleDownloadFile(blob, `quotation.pdf`)
            },
            onError: (error) => {
                console.error(error)
            },
        }
    )
    return generateQuotationPDF
}
