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

    return {
        sendOnboardingMutation,
    }
}
