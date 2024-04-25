import { useTheme } from '@mui/material'
import html2canvas from 'html2canvas'
import JsPDF from 'jspdf'
import { useCallback, useRef, useState } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerContext, useLoginStore } from 'src/providers'
import {
    Nullable,
    handleDownloadOnFlutter,
    handleShareFile,
    makeBase64,
} from 'src/utilities'

export interface GeneratePDFArgs {
    download?: boolean
    customerShare?: boolean
    share?: boolean
}

export const useFnaReport = () => {
    const queryClient = useQueryClient()
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false)

    const { customerData } = useCustomerContext()
    const { userLoggedInData: loggedInData } = useLoginStore()

    const reportRef = useRef<Nullable<HTMLDivElement>>(null)
    const theme = useTheme()

    const { mutate: sendMessage } = useMutation(['sendMessage'], async () =>
        authAxios.post(getApiUrl('sendMessage'), {
            messagetype: 'FNADETAILS',
            uniqueid: customerData?.customerId,
            isEmail: true,
            isWhatsApp: true,
        })
    )

    const { mutate: sendDocs } = useMutation(
        ['submitDocs'],
        (base64File: string) =>
            authAxios.post(getApiUrl('submitDocs'), {
                customerId: customerData?.customerId,
                userId: loggedInData?.userid,
                artifacts: [
                    {
                        custDocID: 0,
                        contentyype: base64File.substring(
                            base64File.indexOf('data:') + 5,
                            base64File.indexOf(';')
                        ),
                        imagefile: base64File.slice(
                            base64File.indexOf(',') + 1
                        ),
                        type: 'FNA',
                        subtype: 'FNA',
                        label: 'front',
                        isOcrchecked: true,
                    },
                ],
            }),
        {
            onSuccess: () => {
                if (customerData?.customerId) {
                    queryClient.refetchQueries([
                        'getCustomerAllDetails',
                        customerData?.customerId,
                    ])
                }
                sendMessage()
            },
            onError: (err) => console.log(err),
        }
    )

    const handleGeneratePDF = useCallback(
        async ({
            download = false,
            share = false,
            customerShare = false,
        }: GeneratePDFArgs) => {
            setIsGeneratingPdf(true)
            // toast.info(
            //     `Financial Assessment Report is being generated. It'll be shared to ${customerData?.firstName || 'customer'} and downloaded to your device once generated`
            // )
            try {
                const pages = reportRef.current?.childNodes
                if (!pages) return setIsGeneratingPdf(false)
                const pdf = new JsPDF('p', 'mm', 'a4', true)

                // These are calculated values hardcoded for performance:
                const pdfHeight = 297.11818831998136
                const pdfWidth = 210.0015555555555

                const canvases = await Promise.all(
                    [...pages].map((page) =>
                        html2canvas(page as HTMLElement, {
                            scale: 3,
                            onclone: (doc) => {
                                const clonedParent = doc.getElementById(
                                    'fna-report-container'
                                )
                                if (clonedParent) {
                                    clonedParent.style.setProperty(
                                        'width',
                                        '640px'
                                    )
                                    clonedParent.style.setProperty(
                                        'display',
                                        'flex'
                                    )
                                    clonedParent.style.setProperty(
                                        'overflow-x',
                                        'visible'
                                    )
                                }
                            },
                        })
                    )
                )

                canvases.forEach((canvas, index) => {
                    const paddingTop = 0
                    const paddingRight = 0
                    const paddingBottom = 0
                    const paddingLeft = 0

                    const canvasWidth = 1914
                    const canvasHeight = 2708
                    // const canvasWidth = canvas.width + paddingLeft + paddingRight
                    // const canvasHeight = canvas.height + paddingTop + paddingBottom

                    const newCanvas = document.createElement('canvas')
                    newCanvas.width = canvasWidth
                    newCanvas.height = canvasHeight
                    const ctx = newCanvas.getContext('2d')

                    if (ctx) {
                        ctx.fillStyle = theme.palette.primary.dark // Background color
                        ctx.fillRect(0, 0, canvasWidth, canvasHeight)

                        ctx.drawImage(canvas, paddingLeft, paddingTop)
                    }

                    const imgData = newCanvas.toDataURL('image/png')
                    // const imgProps = pdf.getImageProperties(imgData)
                    // const pdfWidth = pdf.internal.pageSize.getWidth()
                    // const pdfHeight =
                    //     (imgProps.height * pdfWidth) / imgProps.width

                    pdf.addImage(
                        imgData,
                        'PNG',
                        0,
                        0,
                        pdfWidth,
                        pdfHeight,
                        undefined,
                        'FAST'
                    )

                    if (index < pages.length - 1) {
                        pdf.addPage()
                    }
                })

                const pdfBlob = pdf.output('blob')
                const fileToShare = new File([pdfBlob], 'fna-report.pdf', {
                    type: 'application/pdf',
                })
                const pdfBase64 = await makeBase64(fileToShare)

                if (customerShare) {
                    sendDocs(pdfBase64)
                }

                if (share) {
                    if (window.flutter_inappwebview) handleShareFile(pdfBase64)
                    else if (navigator.canShare({ files: [fileToShare] })) {
                        await navigator.share({ files: [fileToShare] })
                    } else {
                        pdf.save('fna-report.pdf')
                        setIsGeneratingPdf(false)
                        return
                    }
                }

                if (download) {
                    if (window.flutter_inappwebview) {
                        handleDownloadOnFlutter(
                            pdfBase64,
                            `fna-report-${Date.now()}`
                        )
                        setIsGeneratingPdf(false)
                        return
                    }
                    pdf.save('fna-report.pdf')
                }

                setIsGeneratingPdf(false)
            } catch (error) {
                setIsGeneratingPdf(false)
            }
        },
        [sendDocs, theme.palette.primary.dark]
    )

    return {
        refs: {
            reportRef,
        },
        setIsGeneratingPdf,
        isGeneratingPdf,
        handleGeneratePDF,
    }
}
