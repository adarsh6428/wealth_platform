import { useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers'

export const useAgentActivityTypeData = () => {
    const { agentLoggedInData } = useAgentManagerStore()
    const [activityTypeList, setActivityTypeList] = useState()

    const getAgentActivityTypeData = useQuery(
        ['getUserActivityType'],
        () =>
            authAxios.post(getApiUrl('getUserActivityType'), {
                userid: agentLoggedInData?.userid ?? '',
            }),
        {
            onSuccess: (res) => {
                setActivityTypeList(res.data.response)
            },
        }
    )

    interface IAgentActivityTypeSidebar {
        userid: string
        activityName: string
    }

    const getAgentActivityTypeSidebarData = useMutation(
        ['getUserActivityAssignee'],
        (values: IAgentActivityTypeSidebar) =>
            authAxios.post(getApiUrl('getUserActivityAssignee'), values)
    )

    return {
        activityTypeList,
        getAgentActivityTypeData,
        getAgentActivityTypeSidebarData,
    }
}

export const useAgentActivityReporteeData = () => {
    const { agentLoggedInData } = useAgentManagerStore()
    const [agentActivityReporteeData, setAgentActivityReporteeData] = useState()

    const getAgentActivityReporteeData = useQuery(
        ['getActivityUserReportees'],
        () =>
            authAxios.post(getApiUrl('getActivityUserReportees'), {
                userid: agentLoggedInData?.userid ?? '',
            }),
        {
            onSuccess: (res) => {
                setAgentActivityReporteeData(res.data.response)
            },
        }
    )

    return {
        agentActivityReporteeData,
        getAgentActivityReporteeData,
    }
}
