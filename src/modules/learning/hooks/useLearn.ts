import { useCallback, useState } from 'react'
import { useMutation } from 'react-query'
import { useFlutterLoopBack } from 'src/hooks'
import { authAxios, getApiUrl } from 'src/http'
import { useLoginStore } from 'src/providers'
import { Nullable, isWebUrl } from 'src/utilities'

export const useLearn = () => {
    const [userLearningLink, setUserLearningLink] = useState<Nullable<string>>()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { handleExternalSiteRedirect } = useFlutterLoopBack()

    const openLearningPortal = useCallback(
        (url: string) => {
            if (window.flutter_inappwebview) {
                handleExternalSiteRedirect(url)
                return
            }
            window.open(url, '_blank')
        },
        [handleExternalSiteRedirect]
    )

    const getUserLearningLink = useMutation(
        ['getUserLearningLink', userLoggedInData?.userid],
        () =>
            authAxios.get(
                getApiUrl('getUserLearningLink', {
                    userId: userLoggedInData?.userid ?? '',
                })
            ),
        {
            onSuccess: (res) => {
                const url = res.data.response
                if (!isWebUrl(url)) return
                setUserLearningLink(res.data.response)
                openLearningPortal(url)
            },
            onError: (error) => console.log(error),
            // enabled: !!userLoggedInData?.userid,
        }
    )

    const onLearnClick = useCallback(() => {
        if (userLearningLink) {
            openLearningPortal(userLearningLink)
            return
        }

        getUserLearningLink.mutate()
    }, [getUserLearningLink, openLearningPortal, userLearningLink])

    return {
        onLearnClick,
        getUserLearningLink,
        userLearningLink,
    }
}
