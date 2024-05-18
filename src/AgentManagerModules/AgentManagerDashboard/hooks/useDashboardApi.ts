import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers'

interface IDashboardAPIPayload {
    loggedUserID: string
    sectionName: string
    searchUserid?: string
}
const fetchDashboard = (payload: IDashboardAPIPayload) =>
    authAxios.post(getApiUrl('getDashboardData'), payload)

const QUERY_KEY = 'dashboard'

export const useDashboardApi = ({
    searchUserid = '',
    sectionName,
}: Omit<IDashboardAPIPayload, 'loggedUserID'>) => {
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()
    return useQuery({
        queryKey: [
            QUERY_KEY,
            agentLoggedInData?.userid,
            sectionName,
            searchUserid,
        ],
        queryFn: () =>
            fetchDashboard({
                loggedUserID: agentLoggedInData?.userid ?? '',
                searchUserid: searchUserid === 'all' ? '' : searchUserid,
                sectionName,
            }),
        enabled: !!agentLoggedInData?.userid,
        select: (data) => data.data.response,
    })
}
