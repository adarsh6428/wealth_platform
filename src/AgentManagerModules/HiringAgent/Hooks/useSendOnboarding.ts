import { useMutation } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'

export const useSendOnboarding = () => {
    const sendOnboardingMutation = useMutation(
        ({ userid, statuscode }: { userid: string; statuscode: string }) =>
            authAxios.get(
                getApiUrl('sendOnboarding', {
                    userid,
                    statuscode,
                })
            )
    )

    const triggerSendOnboarding = (statuscode: string, userid: string) => {
        sendOnboardingMutation.mutate({ userid, statuscode })
    }

    return {
        sendOnboardingMutation,
        triggerSendOnboarding,
    }
}
