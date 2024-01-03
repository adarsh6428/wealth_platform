import { AxiosError, AxiosResponse } from 'axios'
import { useMutation } from 'react-query'
import { toast } from 'react-toastify'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentBoardingContext } from 'src/providers'

export const useSendOnboarding = () => {
    const { agentDetailAPI } = useAgentBoardingContext()

    const sendOnboardingMutation = useMutation(
        (statuscode: string) =>
            authAxios.get(
                getApiUrl('sendOnboarding', {
                    userid: agentDetailAPI?.userId ?? '',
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

    const triggerSendOnboarding = (statuscode: string) => {
        sendOnboardingMutation.mutate(statuscode)
    }

    return {
        triggerSendOnboarding,
    }
}
