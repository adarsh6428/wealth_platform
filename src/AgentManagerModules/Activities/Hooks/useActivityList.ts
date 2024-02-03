import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'
import { useAgentManagerStore } from 'src/providers'

interface IActivityType {
    activityName: string
    activityDesc: string
    activityCount: number
    activityClosed: number
    priority: 'LOW' | 'MEDIUM' | 'HIGH'
    id: number
}

export interface IActivitySidebar {
    id: string
    activityName: string
    uniqueID: string
    startDate: string
    endDate: string
    closedDate: string
    taskHeading: string
    taskSubHeading: string
    taskDescription: string
    remarks: string | null
    status: string
    redirectionURL: string | null
    assignedTo: string
    assignedBy: string
    createdon: string
    createdby: string
    updatedon: string | null
    updatedby: string | null
    otherKeyID: string | null
    assignedName: string
}

export const useAgentActivityTypeData = () => {
    const { agentLoggedInData } = useAgentManagerStore()
    const [activityTypeList, setActivityTypeList] = useState<IActivityType[]>(
        []
    )
    const [selectedActivityName, setSelectedActivityName] = useState<string>('')

    const getAgentActivityTypeData = useQuery(
        ['getUserActivityType'],
        () =>
            authAxios.post(getApiUrl('getUserActivityType'), {
                userid: agentLoggedInData?.userid ?? '',
            }),
        {
            onSuccess: (res) => {
                setActivityTypeList(
                    res.data.response.map((row: { activityName: string }) => ({
                        ...row,
                        id: row.activityName,
                    }))
                )
            },
        }
    )

    const [activitySideBarDetails, setActivitySideBarDetails] = useState<
        IActivitySidebar[]
    >([])
    const getAgentActivityTypeSidebarData = useQuery(
        ['getUserActivityAssignee', selectedActivityName],
        () =>
            authAxios.post(getApiUrl('getUserActivityAssignee'), {
                userid: agentLoggedInData?.userid ?? '',
                activityName: selectedActivityName,
            }),
        {
            onSuccess: (res) => {
                setActivitySideBarDetails(res.data.response)
                console.log(res)
            },
        }
    )

    console.log(selectedActivityName)

    return {
        activityTypeList,
        getAgentActivityTypeData,
        getAgentActivityTypeSidebarData,
        selectedActivityName,
        setSelectedActivityName,
        activitySideBarDetails,
    }
}

interface IAgentActivityReporteeData {
    userId: string
    agentName: string
    totalDueToday: number
    totalClosedToday: number
    totalActivityWeek: number
    totalPendingActivityWeek: number
}

export const useAgentActivityReporteeData = () => {
    const { agentLoggedInData } = useAgentManagerStore()
    const [agentActivityReporteeData, setAgentActivityReporteeData] = useState<
        IAgentActivityReporteeData[]
    >([])

    const getAgentActivityReporteeData = useQuery(
        ['getActivityUserReportees'],
        () =>
            authAxios.post(getApiUrl('getActivityUserReportees'), {
                userid: agentLoggedInData?.userid ?? '',
            }),
        {
            onSuccess: (res) => {
                setAgentActivityReporteeData(
                    res.data.response.map((row: { userId: string }) => ({
                        ...row,
                        id: row.userId,
                    }))
                )
            },
        }
    )

    return {
        agentActivityReporteeData,
        getAgentActivityReporteeData,
    }
}
