import { useEffect } from 'react'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { useLoginStore } from 'src/providers'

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
    const { updateAgentDetail } = useUpdateAgent()
    const { loggedInData: userLoggedInData } = useLoginStore()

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
    window.updateLastestFirebaseToken = (FirebaseToken: string) => {
        try {
            if(!!userLoggedInData?.userid){
                updateAgentDetail.mutate(
                    {
                        userId: userLoggedInData?.userid ?? '',
                        loggedUserID: userLoggedInData?.userid ?? '',
                        deviceid: FirebaseToken,
                    }
                )
            }    
        } catch (error) {
            console.log(error)
        }
    }
      
    
    return { handleExternalSiteRedirect: handleExternalSiteOpen }
}
