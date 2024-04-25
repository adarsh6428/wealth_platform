import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers'

const QUERY_KEY = 'getCustomersWithPendingFna'

export const usePendingFNAApi = () => {
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()
    return useQuery({
        queryKey: [QUERY_KEY],
        queryFn: () =>
            authAxios.get(
                getApiUrl('getCustomersWithPendingFna', {
                    userId: agentLoggedInData?.userid ?? '',
                })
            ),
        select: (res) => res.data.response,
    })
}
