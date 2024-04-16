/* eslint-disable no-restricted-syntax */
import { useTheme } from '@mui/material'
import html2canvas from 'html2canvas'
import JsPDF from 'jspdf'
import { useCallback, useRef, useState } from 'react'
import {
    Nullable,
    handleDownloadOnFlutter,
    handleShareFile,
    makeBase64,
} from 'src/utilities'

export const useFnaReport = () => {
    const page1Ref = useRef<Nullable<HTMLDivElement>>(null)
    const page2Ref = useRef<Nullable<HTMLDivElement>>(null)
    const page3Ref = useRef<Nullable<HTMLDivElement>>(null)
    const page4Ref = useRef<Nullable<HTMLDivElement>>(null)
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false)

    const reportRef = useRef<Nullable<HTMLDivElement>>(null)
    const theme = useTheme()

    const handleGeneratePDF = useCallback(
        async (isDownload: boolean = false) => {
            setIsGeneratingPdf(true)
            const pages = reportRef.current?.childNodes
            const parent = page1Ref.current?.parentElement
            parent?.style.setProperty('display', 'flex')
            parent?.style.setProperty('overflow-x', 'visible')
            try {
                const pdf = new JsPDF('p', 'mm', 'a4', true)
                if (!pages) return
                if (
                    !page1Ref.current ||
                    !page2Ref.current ||
                    !page3Ref.current ||
                    !page4Ref.current
                )
                    return setIsGeneratingPdf(false)

                const [page1, page2, ...rest] = pages

                // const pdfWidth = pdf.internal.pageSize.getWidth()
                // const pdfHeight =
                //     (imgProps.height * pdfWidth) / imgProps.width
                // These are calculated using above calculations and hardcoded for performance:
                const pdfHeight = 297.11818831998136
                const pdfWidth = 210.0015555555555

                const canvases = await Promise.all(
                    [page1, ...rest].map((page) =>
                        html2canvas(page as HTMLElement, {
                            scale: 3,
                        })
                    )
                )
                // TODO: this is hack for tainted canvas error (which hides chart on page2) for now. Need to find a better solution.
                const canvas2 = await html2canvas(page2 as HTMLElement, {
                    scale: 3,
                })
                const [canvas1, ...restCanvas] = canvases
                const allCanvases = [canvas1, canvas2, ...restCanvas]

                for (const [index, canvas] of allCanvases.entries()) {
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

                parent?.style.setProperty('display', 'none')
                parent?.style.setProperty('overflow-x', 'auto')

                // Share and download PDF file in flutter
                if (window.flutter_inappwebview) {
                    const pdfBlob = pdf.output('blob')
                    const fileToShare = new File([pdfBlob], 'fna-report.pdf', {
                        type: 'application/pdf',
                    })
                    const pdfBase64 = await makeBase64(fileToShare)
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
                parent?.style.setProperty('display', 'none')
                parent?.style.setProperty('overflow-x', 'auto')
            }
        },
        [theme.palette.primary.dark]
    )

    return {
        refs: {
            page1Ref,
            page2Ref,
            page3Ref,
            page4Ref,
            reportRef,
        },
        isGeneratingPdf,
        handleGeneratePDF,
    }
}
