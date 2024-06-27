import { makeBase64 } from '.'

export const handleLaunchPhone = (phoneNo: string) => {
    window.flutter_inappwebview
        ?.callHandler('openPhone', phoneNo)
        .then(() => {
            console.log('Successfully launched Phone')
        })
        .catch((error: unknown) => console.log(error))
}

export const handleLaunchEmail = ({
    emailId,
    subject = '',
}: {
    emailId: string
    subject?: string
}) => {
    window.flutter_inappwebview
        ?.callHandler('openMail', emailId, subject)
        .then(() => {
            console.log('Successfully launched Email')
        })
        .catch((error: unknown) => console.log(error))
}

export const handleShareFile = (file: unknown) => {
    window.flutter_inappwebview
        ?.callHandler('shareFile', file)
        .then(() => {
            console.log('Successfully shared file')
        })
        .catch((error: unknown) => console.log(error))
}

export const handleDownloadFile = async (fileBlob: Blob, fileName: string) => {
    if (window.flutter_inappwebview) {
        const fileToDownload = new File([fileBlob], fileName, {
            type: 'application/pdf',
        })
        const pdfBase64 = await makeBase64(fileToDownload)
        handleDownloadOnFlutter(pdfBase64, `${fileName}-${Date.now()}`)
        return
    }
    const url = window.URL.createObjectURL(fileBlob)
    const a = document.createElement('a')
    a.style.display = 'none'
    a.href = url
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
}

export const handleDownloadOnFlutter = (file: unknown, fileName: string) => {
    window.flutter_inappwebview
        ?.callHandler('DownloadFile', file, fileName)
        .then(() => {
            console.log('Successfully downloaded file')
        })
        .catch((error: unknown) => console.log(error))
}
export const handleExternalSiteOpen = (url: string) => {
    window.flutter_inappwebview?.callHandler('openUrlScreen', url).then(() => {
        console.log('Successfully Opened URL')
    })
}

export const externalRedirect = (
    link: string | undefined | null,
    target = '_blank',
    features = 'noopener'
) => {
    if (!link) return
    if (window.flutter_inappwebview) {
        handleExternalSiteOpen(link)
        return
    }
    window.open(link, target, features)
}

export const handleFetchFirebaseToken = () =>
    window.flutter_inappwebview?.callHandler('getFirebaseToken')
export const asyncHandleFetchFirebaseToken = async () => {
    const res =
        await window.flutter_inappwebview?.callHandler('getFirebaseToken')
    console.log('asyncHandleFetchFirebaseToken', res)
}
