import { useEffect } from 'react'

export const useFlutterLoopBack = (
    onLoopBack?: ({ url }: { url?: string }) => void
) => {
    const handleExternalSiteOpen = (url: string) => {
        window.flutter_inappwebview
            ?.callHandler('openUrlScreen', url)
            .then(() => {
                console.log('Successfully Opened URL')
            })
    }
    useEffect(() => {
        window.onBackToApp = ({ url }) => {
            onLoopBack?.({ url })
            console.log('Back to App flutter hook')
        }
        return () => {
            window.onBackToApp = () => {}
        }
    }, [onLoopBack])
    return { handleExternalSiteRedirect: handleExternalSiteOpen }
}
