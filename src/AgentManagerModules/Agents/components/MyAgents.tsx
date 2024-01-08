import { MoreVert, SearchOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Chip,
    CircularProgress,
    Container,
    Dialog,
    DialogContent,
    DialogTitle,
    Divider,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Menu,
    MenuItem,
    OutlinedInput,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import {
    DataGrid,
    GridColDef,
    GridRowParams,
    GridRowSelectionModel,
} from '@mui/x-data-grid'
import { SetStateAction, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMasterAgentData } from 'src/AgentManagerModules'
import { useAgentManagerStore } from 'src/providers/authAgentManager'
import { useUpdateBulkStatus } from '../hooks'

export const MyAgents = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const [searchValue, setSearchValue] = useState<string>('')
    const [currentHiringActiveChip, setCurrentHiringActiveChip] =
        useState<string>('ACTV')
    const [rowSelectionModel, setRowSelectionModel] =
        useState<GridRowSelectionModel>([])
    const [isAssignToDialogOpen, setIsAssignToDialogOpen] =
        useState<boolean>(false)

    const { agentLoggedInData } = useAgentManagerStore()
    const { masterAgentData, getAgentMasterData, agentRowsCount } =
        useMasterAgentData()
    const { allAgentsList, saveAdminBulkStatus } = useUpdateBulkStatus()

    const fetchGetAgentMasterData = () => {
        getAgentMasterData.mutate({
            pageName: 'MYAGENT',
            stageCode: currentHiringActiveChip,
            pageIndex: '0',
            pageSize: '100',
            loggedUserID: agentLoggedInData?.userid ?? '',
        })
    }

    useEffect(() => {
        fetchGetAgentMasterData()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentHiringActiveChip])

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleRowClick = (rowData: GridRowParams) => {
        navigate(`/agent-manager/my-agents/agent-profile?agentId=${rowData.id}`)
    }

    const [currentActiveMenu, setCurrentActiveMenu] =
        useState<null | HTMLDivElement>(null)

    const [activeMenuProp, setActiveMenuProp] = useState({
        isActive: false,
        id: '0',
    })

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

    const formatDate = (dateString: string): string => {
        const parsedDate = new Date(Date.parse(dateString))

        const months = [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec',
        ]

        const day = parsedDate.getDate()
        const month = months[parsedDate.getMonth()]
        const year = parsedDate.getFullYear()

        const addOrdinalSuffix = (day: number): string => {
            switch (day) {
                case 1:
                    return `${day}st`
                case 2:
                    return `${day}nd`
                case 3:
                    return `${day}rd`
                default:
                    return `${day}th`
            }
        }

        const formattedResult = `${addOrdinalSuffix(day)} ${month}, ${year}`

        return formattedResult
    }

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
                    <Typography className="name">{`${params.row.firstName} ${params.row.lastName}`}</Typography>
                    <Typography className="user-id">
                        {params.row.userId}
                    </Typography>
                </Stack>
            ),
        },
        {
            field: 'roleName',
            headerName: 'Status',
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
            headerName: 'Total Clients',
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
            renderCell: (params) => formatDate(params.row.createdon),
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

    return (
        <AgentListStyles>
            <Container>
                {rowSelectionModel.length === 0 ? (
                    <Stack className="chip-filter-container">
                        <Stack className="chip-container">
                            <Chip
                                label={`Active (${
                                    agentRowsCount?.find(
                                        (rows) => rows.labelCode === 'ACTV'
                                    )?.labelCount ?? '0'
                                })`}
                                className={`chip-item ${
                                    currentHiringActiveChip === 'ACTV'
                                        ? 'active'
                                        : ''
                                }`}
                                onClick={() => handleCurrentActiveTab('ACTV')}
                            />
                            <Chip
                                label={`Archived (${
                                    agentRowsCount?.find(
                                        (rows) => rows.labelCode === 'ARCH'
                                    )?.labelCount ?? '0'
                                })`}
                                className={`chip-item ${
                                    currentHiringActiveChip === 'ARCH'
                                        ? 'active'
                                        : ''
                                }`}
                                onClick={() => handleCurrentActiveTab('ARCH')}
                            />
                        </Stack>

                        <Stack className="filter-search-container">
                            <OutlinedInput
                                type="text"
                                placeholder="search"
                                className="search-item"
                                value={searchValue}
                                onChange={handleSearchValue}
                                endAdornment={
                                    <IconButton>
                                        <SearchOutlined />
                                    </IconButton>
                                }
                            />
                        </Stack>
                    </Stack>
                ) : (
                    <Stack className="selected-items-container">
                        <Stack className="selected-items-btns">
                            <Typography className="title-text">
                                {rowSelectionModel.length} selected
                            </Typography>
                            <Typography>Available Options:</Typography>
                            <Stack className="selected-items-btns">
                                <Button
                                    className="selected-items-btn"
                                    variant="text"
                                    disableRipple
                                    onClick={() =>
                                        moveAgentToArchive(
                                            rowSelectionModel.map(String)
                                        )
                                    }
                                >
                                    ARCHIVE
                                </Button>
                                <Divider
                                    sx={{ background: theme.palette.divider }}
                                    variant="middle"
                                    orientation="vertical"
                                    flexItem
                                />
                                <Button
                                    className="selected-items-btn"
                                    variant="text"
                                    disableRipple
                                    onClick={() =>
                                        setIsAssignToDialogOpen(true)
                                    }
                                >
                                    Assign To Else
                                </Button>
                            </Stack>
                        </Stack>
                        <Box className="selected-items-btns">
                            <Button
                                variant="text"
                                className="selected-items-btn"
                                disableRipple
                                onClick={() => handleDiscardSelection()}
                            >
                                Discard Selection
                            </Button>
                        </Box>
                    </Stack>
                )}

                <Box className="hiring-agent-table-data">
                    {getAgentMasterData.isLoading ? (
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                my: 4,
                            }}
                        >
                            <CircularProgress
                                sx={{ color: theme.palette.common.white }}
                            />
                        </Box>
                    ) : (
                        <DataGrid
                            rows={masterAgentData}
                            columns={agentTableColumns}
                            className="hiring-data-table"
                            disableVirtualization
                            pageSizeOptions={[100]}
                            rowHeight={68}
                            rowSelectionModel={rowSelectionModel}
                            onRowSelectionModelChange={(
                                newRowSelectionModel
                            ) => {
                                setRowSelectionModel(newRowSelectionModel)
                            }}
                            checkboxSelection={
                                currentHiringActiveChip === 'ACTV'
                            }
                            disableRowSelectionOnClick={
                                currentHiringActiveChip === 'ARCH'
                            }
                            onRowClick={
                                currentHiringActiveChip === 'ACTV'
                                    ? handleRowClick
                                    : undefined
                            }
                        />
                    )}
                </Box>

                <Dialog
                    open={isAssignToDialogOpen}
                    onClose={() => setIsAssignToDialogOpen(false)}
                    scroll="paper"
                    PaperProps={{
                        style: {
                            width: '300px',
                            maxHeight: '400px',
                        },
                    }}
                >
                    <DialogTitle>Select Assign to Else</DialogTitle>
                    <DialogContent sx={{ px: 1 }}>
                        <List sx={{ p: 0 }}>
                            {allAgentsList.map((agent) => (
                                <ListItem
                                    disableGutters
                                    sx={{ p: 0 }}
                                    key={agent.userId}
                                >
                                    <ListItemButton
                                        sx={{ py: 0.5 }}
                                        onClick={() =>
                                            rowSelectionModel
                                                ? assignAgentToElse(
                                                      rowSelectionModel.map(
                                                          String
                                                      ),
                                                      agent.userId
                                                  )
                                                : assignAgentToElse(
                                                      [activeMenuProp.id],
                                                      agent.userId
                                                  )
                                        }
                                    >
                                        <ListItemText
                                            primary={`${agent.firstName} ${agent.lastName}`}
                                            secondary={agent.userId}
                                        />
                                    </ListItemButton>
                                </ListItem>
                            ))}
                        </List>
                    </DialogContent>
                </Dialog>
            </Container>
        </AgentListStyles>
    )
}

const AgentListStyles = styled(Box)(({ theme }) => ({
    '.chip-filter-container': {
        flexDirection: 'column',
        justifyContent: 'space-between',
        marginTop: theme.spacing(2),
        gap: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            flexDirection: 'row',
        },
    },
    '.chip-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
        overflow: 'auto',
        '& .chip-item': {
            padding: theme.spacing(1.5),
            background: theme.palette.background.paper,
            '&.active': {
                background: theme.palette.info.main,
            },
        },
    },
    '.hiring-agent-table-data': {
        marginTop: theme.spacing(2),
        width: '100%',
    },
    '.hiring-data-table': {
        border: 0,
        height: 'auto',
        borderColor: 'unset',
        '& .MuiDataGrid-row ': {
            background: `${theme.palette.background.paper} !important`,
            marginTop: theme.spacing(0.5),
            marginBottom: theme.spacing(0.5),
            border: 0,
            borderRadius: theme.spacing(2),
            '& .name': {
                fontSize: '15px',
                fontWeight: 700,
            },
            '& .user-id': {
                fontSize: '14px',
                color: theme.palette.common.white,
                opacity: '0.4',
            },
        },

        '& .MuiDataGrid-row:hover': {
            background: '#003A4A',
        },
        '& .MuiDataGrid-cell': {
            border: 0,
            padding: '0 16px',
        },
        '& .MuiDataGrid-cell:focus': {
            outline: 'none',
        },
        '.MuiDataGrid-columnHeaders': {
            background: theme.palette.background.paper,
            border: 0,
            borderRadius: theme.spacing(2),
            marginBottom: theme.spacing(0.5),
        },
        '.MuiDataGrid-virtualScrollerRenderZone': {
            position: 'static',
        },
        '.MuiDataGrid-virtualScrollerContent': {
            height: 'auto !important',
        },
        '& .menu-options': {},
    },
    '.filter-search-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
    },
    '.filter-chip-item': {
        background: theme.palette.background.paper,
        color: '#1CC7F4',
        '& .MuiChip-icon': {
            color: '#1CC7F4',
        },
    },
    '.search-item': {
        background: theme.palette.background.paper,
        borderRadius: theme.spacing(2),
        '& input': {
            padding: 0,
            paddingRight: theme.spacing(0.5),
            paddingLeft: theme.spacing(1.5),
            fontSize: '11px',
        },
        '& button': {
            padding: theme.spacing(0.5),
        },
    },
    '.selected-items-container': {
        marginTop: theme.spacing(3),
        marginBottom: theme.spacing(3),
        flexDirection: 'row',
        gap: theme.spacing(3),
        justifyContent: 'space-between',
        '& .title-text': {
            fontWeight: 700,
        },
    },
    '.selected-items-btns': {
        flexDirection: 'row',
        gap: theme.spacing(2),
        '.selected-items-btn': {
            padding: 0,
            lineHeight: 1,
        },
    },
}))
