import { AxiosError, AxiosResponse } from 'axios'
import { useMutation } from 'react-query'
import { toast } from 'react-toastify'
import {
    useAgentDetails,
    useAgentHiringData,
    useUpdateAgent,
} from 'src/AgentManagerModules'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentBoardingContext } from 'src/providers'

export const useSendOnboarding = () => {
    const { updateAgentDetail } = useUpdateAgent()
    const { agentDetailAPI } = useAgentBoardingContext()
    const { getAgentHiringData } = useAgentHiringData()
    const { getAgentDetails } = useAgentDetails()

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

                updateAgentDetail.mutate(
                    {
                        userId: agentDetailAPI?.userId ?? '',
                        loggedUserID: agentDetailAPI?.userId ?? '',
                        stagecode: 'ONBD',
                    },
                    {
                        onSuccess: () => {
                            getAgentHiringData.refetch()
                            getAgentDetails.refetch()
                        },
                    }
                )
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
