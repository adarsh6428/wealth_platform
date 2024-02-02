import { MoreVert } from '@mui/icons-material'
import { IconButton, Menu, MenuItem, Stack, Typography } from '@mui/material'
import {
    GridColDef,
    GridRowParams,
    GridRowSelectionModel,
} from '@mui/x-data-grid'
import { SetStateAction, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMasterAgentData } from 'src/AgentManagerModules'
import { useAgentManagerStore } from 'src/providers'
import { convertTimestamp } from 'src/utilities/helpers/dateStdToReqFormat'
import { useUpdateBulkStatus } from '.'

export const useMyAgentsFunction = () => {
    const navigate = useNavigate()
    const pageSize = '20'

    const [searchValue, setSearchValue] = useState<string>('')
    const [currentHiringActiveChip, setCurrentHiringActiveChip] =
        useState<string>('ACTV')
    const [pageIndex, setPageIndex] = useState('0')
    const [rowSelectionModel, setRowSelectionModel] =
        useState<GridRowSelectionModel>([])
    const [isAssignToDialogOpen, setIsAssignToDialogOpen] =
        useState<boolean>(false)
    const [currentActiveMenu, setCurrentActiveMenu] =
        useState<null | HTMLDivElement>(null)
    const [activeMenuProp, setActiveMenuProp] = useState({
        isActive: false,
        id: '0',
    })

    const { agentLoggedInData } = useAgentManagerStore()
    const { masterAgentData, getAgentMasterData, agentRowsCount } =
        useMasterAgentData()
    const { allAgentsList, saveAdminBulkStatus } = useUpdateBulkStatus()

    const fetchGetAgentMasterData = () => {
        getAgentMasterData.mutate({
            pageName: 'MYAGENT',
            stageCode: currentHiringActiveChip,
            pageIndex,
            pageSize,
            loggedUserID: agentLoggedInData?.userid ?? '',
        })
    }

    useEffect(() => {
        fetchGetAgentMasterData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentHiringActiveChip, pageIndex])

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleRowClick = (rowData: GridRowParams) => {
        navigate(`/agent-manager/my-agents/agent-profile?agentId=${rowData.id}`)
    }

    const handleMenuClick = (
        event: React.MouseEvent<HTMLButtonElement>,
        id: string
    ) => {
        setCurrentActiveMenu(event.target as HTMLDivElement | null)
        setActiveMenuProp({
            isActive: !activeMenuProp.isActive,
            id,
        })
    }

    const handleClose = () => {
        setActiveMenuProp({
            isActive: false,
            id: '0',
        })
        setCurrentActiveMenu(null)
    }

    const handleCurrentActiveTab = (value: string) => {
        setCurrentHiringActiveChip(value)
    }

    const moveAgentToArchive = (agentIds: string[]) => {
        saveAdminBulkStatus.mutate(
            {
                updateType: 'STATUS',
                statuscode: 'ARCH',
                loggedUserID: agentLoggedInData?.userid ?? '',
                lstUserID: agentIds,
            },
            {
                onSuccess: () => {
                    fetchGetAgentMasterData()
                },
            }
        )
    }

    const assignAgentToElse = (agentIds: string[], assignTo: string) => {
        saveAdminBulkStatus.mutate(
            {
                updateType: 'ASSIGNED',
                assigendTo: assignTo,
                loggedUserID: agentLoggedInData?.userid ?? '',
                lstUserID: agentIds,
            },
            {
                onSuccess: () => {
                    fetchGetAgentMasterData()
                },
            }
        )

        setIsAssignToDialogOpen(false)
    }

    const handleDiscardSelection = () => {
        setRowSelectionModel([])
    }

    const searchMasterAgentData = masterAgentData.filter(
        (agent) =>
            agent.firstName.toLowerCase().includes(searchValue.toLowerCase()) ||
            agent.lastName.toLowerCase().includes(searchValue.toLowerCase())
    )

    const agentTableColumns: GridColDef[] = [
        {
            field: 'agentNameID',
            headerName: 'Agent Name & ID',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            headerClassName: 'hiring-table-header',
            minWidth: 180,
            renderCell: (params) => (
                <Stack>
                    <Typography variant="h6">{`${params.row.firstName} ${params.row.lastName}`}</Typography>
                    <Typography variant="body2" className="user-id">
                        {params.row.userId}
                    </Typography>
                </Stack>
            ),
        },
        {
            field: 'roleName',
            headerName: 'Role',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'location',
            headerName: 'Location',
            sortable: true,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'totalClients',
            headerName: 'Clients',
            sortable: false,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'totalGoals',
            headerName: 'Goals Progress',
            sortable: false,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'salesTier',
            headerName: 'Sales Tier',
            sortable: false,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'createdon',
            headerName: 'Added On',
            sortable: false,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => convertTimestamp(params.row.createdon),
        },
        {
            field: 'options',
            headerName: '',
            sortable: false,
            disableColumnMenu: true,
            headerClassName: 'hiring-table-header',
            align: 'center',
            width: 50,
            renderCell: (params) => (
                <>
                    <IconButton
                        onClick={(event) => {
                            event.stopPropagation()
                            handleMenuClick(event, params.row.id)
                        }}
                    >
                        <MoreVert />
                    </IconButton>
                    <Menu
                        id={`menu-${params.row.id}`}
                        anchorEl={currentActiveMenu}
                        open={activeMenuProp.id === params.row.id}
                        className="menu-options"
                        onClose={handleClose}
                    >
                        <MenuItem
                            className="menu-item"
                            onClick={() => moveAgentToArchive([params.row.id])}
                        >
                            Archive
                        </MenuItem>
                        <MenuItem
                            className="menu-item"
                            onClick={() => setIsAssignToDialogOpen(true)}
                        >
                            Assign to else
                        </MenuItem>
                    </Menu>
                </>
            ),
        },
    ]

    return {
        rowSelectionModel,
        getAgentMasterData,
        masterAgentData,
        agentTableColumns,
        setRowSelectionModel,
        currentHiringActiveChip,
        handleRowClick,
        isAssignToDialogOpen,
        setIsAssignToDialogOpen,
        allAgentsList,
        assignAgentToElse,
        activeMenuProp,
        agentRowsCount,
        handleCurrentActiveTab,
        searchValue,
        setSearchValue,
        handleSearchValue,
        moveAgentToArchive,
        handleDiscardSelection,
        searchMasterAgentData,
        pageIndex,
        setPageIndex,
        pageSize,
    }
}
