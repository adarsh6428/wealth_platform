import { format } from 'date-fns'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers'

const QUERY_KEY = 'agentActivities'
export const useAgentActivitiesApi = ({ date }: { date: Date }) => {
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()
    return useQuery({
        queryKey: [QUERY_KEY, date],
        queryFn: () =>
            authAxios.post(getApiUrl('getAgentActivities'), {
                startDate: format(date, 'dd-MM-yyyy'),
                assignedTo: agentLoggedInData?.userid ?? '',
            }),
        enabled: !!date && !!agentLoggedInData?.userid,
        select: (res) => res.data.response,
    })
}
