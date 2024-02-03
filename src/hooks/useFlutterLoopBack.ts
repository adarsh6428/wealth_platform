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
        window.onBackToApp = (res: string) => {
            try {
                const parsedRes = JSON.parse(res) as { url?: string }
                onLoopBack?.(parsedRes)
                console.log('Back to App flutter hook')
            } catch (error) {
                console.log(error)
            }
        }
        return () => {
            window.onBackToApp = () => {}
        }
    }, [onLoopBack])
    return { handleExternalSiteRedirect: handleExternalSiteOpen }
}
