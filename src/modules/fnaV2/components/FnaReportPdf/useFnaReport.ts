/* eslint-disable no-restricted-syntax */
import { useTheme } from '@mui/material'
import html2canvas from 'html2canvas'
import JsPDF from 'jspdf'
import { useCallback, useRef, useState } from 'react'
import { Nullable, handleShareFile, makeBase64 } from 'src/utilities'

export const useFnaReport = () => {
    const page1Ref = useRef<Nullable<HTMLDivElement>>(null)
    const page2Ref = useRef<Nullable<HTMLDivElement>>(null)
    const page3Ref = useRef<Nullable<HTMLDivElement>>(null)
    const page4Ref = useRef<Nullable<HTMLDivElement>>(null)
    const [isDownloading, setIsDownloading] = useState(false)
    const [file, setFile] = useState<Nullable<string>>(null)

    const reportRef = useRef<Nullable<HTMLDivElement>>(null)
    const theme = useTheme()
    const printDocument = async () => {
        try {
            setIsDownloading(true)
            const pdf = new JsPDF('portrait', 'pt', 'a4')
            if (
                !page1Ref.current ||
                !page2Ref.current ||
                !page3Ref.current ||
                !page4Ref.current
            )
                return
            const canvas1 = await html2canvas(page1Ref.current)
            const imgData1 = canvas1.toDataURL('image/png')
            pdf.addImage(imgData1, 'PNG', 0, 0, 0, 0)

            const canvas2 = await html2canvas(page2Ref.current)
            const imgData2 = canvas2.toDataURL('image/png')
            pdf.addPage()
            pdf.addImage(imgData2, 'PNG', 0, 0, 0, 0)

            const canvas3 = await html2canvas(page3Ref.current)

            const imgData3 = canvas3.toDataURL('image/png')
            pdf.addPage()
            pdf.addImage(imgData3, 'PNG', 0, 0, 0, 0)

            const canvas4 = await html2canvas(page4Ref.current)
            const imgData4 = canvas4.toDataURL('image/png')
            pdf.addPage()
            pdf.addImage(imgData4, 'PNG', 0, 0, 0, 0)
            const fileUrl = pdf.output('datauristring')

            // setFile(file)
            setIsDownloading(false)
        } catch (error) {
            setIsDownloading(false)
        }
    }

    const handleDownload = useCallback(async () => {
        setIsDownloading(true)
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
                return setIsDownloading(false)

            // const pages = [
            //     page1Ref.current,
            //     page2Ref.current,
            //     page3Ref.current,
            //     page4Ref.current,
            // ]

            for (const [index, page] of pages.entries()) {
                // eslint-disable-next-line no-await-in-loop
                const canvas = await html2canvas(page as HTMLElement, {
                    scale: 3,
                })
                // debugger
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
                const imgProps = pdf.getImageProperties(imgData)
                const pdfWidth = pdf.internal.pageSize.getWidth()
                const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width

                pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)

                if (index < pages.length - 1) {
                    pdf.addPage()
                }
            }
            parent?.style.setProperty('display', 'none')
            parent?.style.setProperty('overflow-x', 'auto')

            if (window.flutter_inappwebview) {
                const pdfBlob = pdf.output('blob')
                const fileToShare = new File([pdfBlob], 'fna-report.pdf', {
                    type: 'application/pdf',
                })
                const pdfBase64 = await makeBase64(fileToShare)
                handleShareFile(pdfBase64)
                setIsDownloading(false)
                return
            }

            // Share PDF file if supported.
            if (navigator.share) {
                const pdfArraybuffer = pdf.output('arraybuffer')
                const file = new File([pdfArraybuffer], 'fna-report.pdf', {
                    type: 'application/pdf',
                })
                const files = [file]
                if (navigator.canShare({ files })) {
                    await navigator.share({ files })
                    setIsDownloading(false)
                    return
                }
            }

            pdf.save('fna-report.pdf')

            // const fileUrl = pdf.output('datauristring')
            // const data = {
            //     title: 'My PDF Document',
            //     text: 'Check out this PDF document I created!',
            //     url: 'https://developer.mozilla.org',
            // }

            // console.log('can share ', navigator.canShare(data))

            // if (navigator.canShare(data)) {
            //     console.log('inside share')
            //     navigator
            //         .share(data)
            //         .then(() => console.log('Shared successfully'))
            //         .catch((error) => console.error('Error sharing:', error))
            // } else {
            //     console.error('navigator.share is not supported')
            // }
            setIsDownloading(false)
        } catch (error) {
            setIsDownloading(false)
            parent?.style.setProperty('display', 'none')
            parent?.style.setProperty('overflow-x', 'auto')
        }
    }, [theme.palette.primary.dark])

    return {
        refs: {
            page1Ref,
            page2Ref,
            page3Ref,
            page4Ref,
            reportRef,
        },

        isDownloading,
        printDocument,
        handleDownload,
    }
}
