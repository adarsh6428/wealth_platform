import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers'
import { PartialBy } from 'src/utilities'

interface IAgentMasterPayload {
    pageName: 'MYAGENT' | 'HIRING'
    stageCode: 'ALL' | 'ACTV'
    pageIndex: string
    pageSize: string
    loggedUserID: string
}

const QUERY_KEY = 'allAgents'

const fetchAllAgents = (payload: IAgentMasterPayload) =>
    authAxios.post(getApiUrl('getAllUserMaster'), payload)

export const useAllAgentApi = ({
    pageName,
    stageCode = 'ALL',
    pageSize = '100',
    pageIndex = '0',
}: PartialBy<
    Omit<IAgentMasterPayload, 'loggedUserID'>,
    'stageCode' | 'pageIndex' | 'pageSize'
>) => {
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()
    return useQuery({
        queryKey: [QUERY_KEY, pageName, stageCode, pageIndex, pageSize],
        queryFn: () =>
            fetchAllAgents({
                stageCode,
                pageIndex,
                pageName,
                pageSize,
                loggedUserID: agentLoggedInData?.userid ?? '',
            }),
        select: (data) => data.data.response,
        enabled: !!agentLoggedInData?.userid,
    })
}
