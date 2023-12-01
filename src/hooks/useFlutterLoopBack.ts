import { useEffect } from 'react'

export const useFlutterLoopBack = (onLoopBack: () => void) => {
    const handleExternalSiteOpen = (url: string) => {
        window.flutter_inappwebview
            ?.callHandler('openUrlScreen', url)
            .then(() => {
                console.log('Successfully Opened URL')
            })
    }
    useEffect(() => {
        window.onBackToApp = () => {
            onLoopBack()
            console.log('Back to App flutter hook')
        }
        return () => {
            window.onBackToApp = () => {}
        }
    }, [onLoopBack])
    return { handleExternalSiteRedirect: handleExternalSiteOpen }
}
