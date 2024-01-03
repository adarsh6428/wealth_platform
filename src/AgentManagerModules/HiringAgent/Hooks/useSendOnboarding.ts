import { AxiosError, AxiosResponse } from 'axios'
import { useMutation } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'

export const useSendOnboarding = () => {
    const sendOnboardingMutation = useMutation(
        ({ userid, statuscode }: { userid: string; statuscode: string }) =>
            authAxios.get(
                getApiUrl('sendOnboarding', {
                    userid,
                    statuscode,
                })
            ),
        {
            onSuccess: (res: AxiosResponse) => {
                toast(res.data.statusMsg)
            },
            onError: (error: AxiosError) => {
                console.error(error)
            },
        }
    )

    const triggerSendOnboarding = (statuscode: string, userid: string) => {
        sendOnboardingMutation.mutate({ userid, statuscode })
    }

    return {
        triggerSendOnboarding,
    }
}
