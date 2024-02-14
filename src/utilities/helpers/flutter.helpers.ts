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
