/* eslint-disable no-restricted-syntax */
import { useTheme } from '@mui/material'
import html2canvas from 'html2canvas'
import JsPDF from 'jspdf'
import { useCallback, useRef, useState } from 'react'
import { useMutation } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { useCustomerContext, useLoginStore } from 'src/providers'
import {
    Nullable,
    handleDownloadOnFlutter,
    handleShareFile,
    makeBase64,
} from 'src/utilities'

export const useFnaReport = () => {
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
            onSuccess: () => sendMessage(),
            onError: (err) => console.log(err),
        }
    )

    const handleGeneratePDF = useCallback(
        async ({ isDownload = false }: { isDownload: boolean }) => {
            setIsGeneratingPdf(true)
            toast.info(
                `Financial Assessment Report is being generated. It'll be shared to ${customerData?.firstName || 'customer'} and downloaded to your device once generated`
            )
            const pages = reportRef.current?.childNodes
            // const parent = page1Ref.current?.parentElement
            // parent?.style.setProperty('display', 'flex')
            // parent?.style.setProperty('overflow-x', 'visible')
            try {
                const pdf = new JsPDF('p', 'mm', 'a4', true)
                if (!pages) return setIsGeneratingPdf(false)

                // const pdfWidth = pdf.internal.pageSize.getWidth()
                // const pdfHeight =
                //     (imgProps.height * pdfWidth) / imgProps.width
                // These are calculated using above calculations and hardcoded for performance:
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

                for (const [index, canvas] of canvases.entries()) {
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
                }

                // parent?.style.setProperty('display', 'none')
                // parent?.style.setProperty('overflow-x', 'auto')

                const pdfBlob = pdf.output('blob')
                const fileToShare = new File([pdfBlob], 'fna-report.pdf', {
                    type: 'application/pdf',
                })
                const pdfBase64 = await makeBase64(fileToShare)
                sendDocs(pdfBase64)

                // Share and download PDF file in flutter
                if (window.flutter_inappwebview) {
                    if (isDownload) {
                        handleDownloadOnFlutter(
                            pdfBase64,
                            `fna-report-${Date.now()}`
                        )
                    } else {
                        handleShareFile(pdfBase64)
                    }
                    setIsGeneratingPdf(false)
                    return
                }

                // Share PDF file if supported.
                if (!isDownload && navigator.share) {
                    const pdfArraybuffer = pdf.output('arraybuffer')
                    const file = new File([pdfArraybuffer], 'fna-report.pdf', {
                        type: 'application/pdf',
                    })
                    const files = [file]
                    if (navigator.canShare({ files })) {
                        await navigator.share({ files })
                        setIsGeneratingPdf(false)
                        return
                    }
                }
                pdf.save('fna-report.pdf')
                setIsGeneratingPdf(false)
            } catch (error) {
                setIsGeneratingPdf(false)
                // parent?.style.setProperty('display', 'none')
                // parent?.style.setProperty('overflow-x', 'auto')
            }
        },
        [customerData?.firstName, sendDocs, theme.palette.primary.dark]
    )

    return {
        refs: {
            reportRef,
        },
        isGeneratingPdf,
        handleGeneratePDF,
    }
}
