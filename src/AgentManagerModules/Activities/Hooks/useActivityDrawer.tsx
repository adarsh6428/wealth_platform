import { East } from '@mui/icons-material'
import { Chip, IconButton, useTheme } from '@mui/material'
import { GridColDef, GridRowParams } from '@mui/x-data-grid'
import { SetStateAction, useState } from 'react'
import { useAgentManagerContext } from 'src/providers'
import { convertTimestamp } from 'src/utilities'
import { IActivitySidebar, useAgentActivityTypeData } from '.'

interface IActivityDrawerFunctionProps {
    handleIsActivityOpen: (val: 'agent' | 'client' | 'activity') => void
}

export const useActivityDrawerFunctions = ({
    handleIsActivityOpen,
}: IActivityDrawerFunctionProps) => {
    const theme = useTheme()
    const [activeAssigneeTab, setActiveAssigneeTab] = useState<string>('All')
    const [searchValue, setSearchValue] = useState('')
    const [activityAgentDetailsInfo, setActivityAgentDetailsInfo] =
        useState<string>('')
    const [currentActiveClientActivity, setCurrentActiveClientActivity] =
        useState<string>('')
    const [activityComment, setActivityComment] = useState<string>('')
    const [isTakeActionDialogOpen, setIsTakeActionDialogOpen] =
        useState<boolean>(false)

    const {
        activityTypeList,
        activitySideBarDetails,
        getAgentActivityTypeSidebarData,
    } = useAgentActivityTypeData()

    const { selectedActivityName } = useAgentManagerContext()

    const handleIsTakeActionDialogOpen = () => {
        setIsTakeActionDialogOpen(!isTakeActionDialogOpen)
    }

    const handleActiveAssigeeTab = (value: string) => {
        setActiveAssigneeTab(value)
    }

    const handleActivityComment = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setActivityComment(event.target.value)
    }

    const circularProgressColors: [string, string, string] = [
        theme.palette.common.lightThemeBlue ?? '',
        theme.palette.common.lightThemeBlue ?? '',
        theme.palette.common.lightThemeBlue ?? '',
    ]

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleRowClick = (
        assignedTo: string,
        val: 'agent' | 'client' | 'activity'
    ) => {
        setActivityAgentDetailsInfo(assignedTo)
        handleIsActivityOpen(val)
    }

    const handleAgentRowClick = (
        rowData: GridRowParams,
        val: 'agent' | 'client' | 'activity'
    ) => {
        setCurrentActiveClientActivity(rowData.row.id)
        handleIsActivityOpen(val)
    }

    interface ReducedTask {
        assignedName: string
        totalTasks: number
        id: string
    }

    const reduceTasks = (data: IActivitySidebar[]): ReducedTask[] => {
        const reducedData: Record<
            string,
            {
                id: string
                activityName: string
                count: number
                assignedTo: string
            }
        > = {}

        data.forEach((task) => {
            const { assignedName, activityName } = task
            if (activityName === selectedActivityName) {
                if (!reducedData[assignedName]) {
                    reducedData[assignedName] = {
                        count: 0,
                        ...task,
                    }
                }
                reducedData[assignedName].count += 1
            }
        })

        const result: ReducedTask[] = Object.entries(reducedData).map(
            ([assignedName, { id, activityName, count, assignedTo }]) => ({
                id,
                activityName,
                assignedName,
                totalTasks: count,
                assignedTo,
            })
        )

        return result
    }

    const searchFilterActivityList = reduceTasks(activitySideBarDetails).filter(
        (activity) =>
            activity.assignedName
                .toLowerCase()
                .includes(searchValue.toLowerCase())
    )
    const searchAgentActivityListFilter = activitySideBarDetails.filter(
        (activity) =>
            activity.assignedTo === activityAgentDetailsInfo &&
            (activeAssigneeTab.toLowerCase() === 'all' ||
                activity.status.toLowerCase() ===
                    activeAssigneeTab.toLowerCase()) &&
            activity.taskSubHeading
                .split('|')[0]
                .toLowerCase()
                .includes(searchValue.toLowerCase())
    )

    const assigneeTableColumns: GridColDef[] = [
        {
            field: 'assignedName',
            headerName: 'Name',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'totalTasks',
            headerName: 'tasks',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'status',
            headerName: 'Status',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            headerClassName: 'hiring-table-header',
            renderCell: () => (
                <Chip
                    label="Open"
                    sx={{
                        background: '#671A1A',
                    }}
                />
            ),
        },
        {
            field: 'options',
            headerName: '',
            sortable: true,
            disableColumnMenu: true,
            headerClassName: 'hiring-table-header',
            align: 'center',
            width: 50,
            renderCell: (params) => (
                <IconButton
                    onClick={() => {
                        handleRowClick(params.row.assignedTo, 'client')
                    }}
                >
                    <East sx={{ color: 'common.lightThemeBlue' }} />
                </IconButton>
            ),
        },
    ]

    const agentActivityListColumns: GridColDef[] = [
        {
            field: 'taskSubHeading',
            headerName: 'Name',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => params.row.taskSubHeading.split('|')[0],
        },
        {
            field: 'closedDate',
            headerName: 'Due Date',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => convertTimestamp(params.row.closedDate),
        },
        {
            field: 'status',
            headerName: 'Status',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Chip
                    label={
                        params.row.status === 'WIP'
                            ? 'WORK IN PROGRESS'
                            : params.row.status
                    }
                    sx={{
                        backgroundColor:
                            params.row.status.toLowerCase() === 'closed'
                                ? '#45716B'
                                : params.row.status === 'WIP'
                                  ? '#846C17'
                                  : '#671A1A',
                    }}
                />
            ),
        },
    ]

    const currentSelectedActivityObject = activityTypeList.find(
        (activity) => activity.activityName === selectedActivityName
    )

    const currentClientActivityObject = activitySideBarDetails.find(
        (activity) => activity.id === currentActiveClientActivity
    )

    return {
        currentSelectedActivityObject,
        circularProgressColors,
        activeAssigneeTab,
        handleActiveAssigeeTab,
        searchValue,
        handleSearchValue,
        getAgentActivityTypeSidebarData,
        searchFilterActivityList,
        assigneeTableColumns,
        handleRowClick,
        activitySideBarDetails,
        activityAgentDetailsInfo,
        searchAgentActivityListFilter,
        agentActivityListColumns,
        handleAgentRowClick,
        currentClientActivityObject,
        activityComment,
        handleActivityComment,
        handleIsTakeActionDialogOpen,
        isTakeActionDialogOpen,
    }
}
