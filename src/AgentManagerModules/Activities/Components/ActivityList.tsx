import { MoreVert, SearchOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Chip,
    CircularProgress,
    Container,
    Divider,
    IconButton,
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
import {
    AgentListStyles,
    useAgentActivityReporteeData,
    useAgentActivityTypeData,
} from 'src/AgentManagerModules'
import { useAgentManagerContext } from 'src/providers'
import {
    ActivityDrawer,
    DueComponent,
    PriorityIcons,
    ReporteeActivityDrawer,
} from '.'

export const ActivityList = () => {
    const theme = useTheme()
    const [currentActivityActiveChip, setCurrentActivityActiveChip] =
        useState<string>('ACTV')
    const [searchValue, setSearchValue] = useState<string>('')
    const [rowSelectionModel, setRowSelectionModel] =
        useState<GridRowSelectionModel>([])
    const [reporteeRowSelectionModel, setReporteeRowSelectionModel] =
        useState<GridRowSelectionModel>([])

    const [activityDrawerOpen, setActivityDrawerOpen] = useState<boolean>(false)
    const [isActivityOpenSection, setIsActivityOpenSection] = useState<
        'agent' | 'client' | 'activity'
    >('agent')

    const [reporteeActivityDrawerOpen, setReporteeActivityDrawerOpen] =
        useState<boolean>(false)

    const { activityShow, setSelectedActivityName, setReporteeAgentActive } =
        useAgentManagerContext()
    const { activityTypeList, getAgentActivityTypeData } =
        useAgentActivityTypeData()

    const { agentActivityReporteeData, getAgentActivityReporteeData } =
        useAgentActivityReporteeData()

    const handleDiscardSelection = () => {
        setRowSelectionModel([])
    }

    const handleCurrentActiveTab = (value: string) => {
        setCurrentActivityActiveChip(value)
    }

    const handleIsActivityOpen = (val: 'agent' | 'client' | 'activity') => {
        setIsActivityOpenSection(val)
    }

    const handleRowClick = (rowData: GridRowParams) => {
        handleActivityDrawer()
        setSelectedActivityName(rowData.row.activityName)
        // setActivitySelected(rowData.row.activityName)
    }

    const handleReporteeRowClick = (rowData: GridRowParams) => {
        handleReporteeActivityDrawer()
        console.log(rowData)
        setReporteeAgentActive(rowData.row.userId)
    }

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleActivityDrawer = () => {
        setActivityDrawerOpen(!activityDrawerOpen)
        setIsActivityOpenSection('agent')
    }

    const handleReporteeActivityDrawer = () => {
        setReporteeActivityDrawerOpen(!reporteeActivityDrawerOpen)
    }

    const searchFilterActivityList = activityTypeList.filter((activity) =>
        activity.activityDesc.toLowerCase().includes(searchValue.toLowerCase())
    )

    const searchFilterActivityAccrossReportee =
        agentActivityReporteeData.filter((activity) =>
            activity.agentName.toLowerCase().includes(searchValue.toLowerCase())
        )

    const activityTableColumns: GridColDef[] = [
        {
            field: 'activityDesc',
            headerName: 'Activity Type',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 220,
            flex: 4,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'priority',
            headerName: 'Priority',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 140,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => <PriorityIcons val={params.row.priority} />,
        },
        {
            field: 'activityCount',
            headerName: 'Activity Count',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 140,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'activityClosed',
            headerName: 'Activity Closed',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 140,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'options',
            headerName: '',
            sortable: false,
            disableColumnMenu: true,
            headerClassName: 'hiring-table-header',
            align: 'center',
            width: 50,
            renderCell: () => (
                <IconButton
                    onClick={(event) => {
                        event.stopPropagation()
                    }}
                >
                    <MoreVert />
                </IconButton>
            ),
        },
    ]

    const reporteeActivityTableColumns: GridColDef[] = [
        {
            field: 'agentName',
            headerName: 'Agent Name',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 220,
            flex: 4,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Stack>
                    <Typography variant="button" className="name">
                        {params.row.agentName}
                    </Typography>
                    <Typography variant="body2" className="user-id">
                        {params.row.id}
                    </Typography>
                </Stack>
            ),
        },
        {
            field: 'completeDue',
            headerName: 'Total Due Today',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <DueComponent
                    taskOpen={params.row.totalClosedToday}
                    totalTasks={params.row.totalDueToday}
                />
            ),
        },
        {
            field: 'totalActivityWeek',
            headerName: 'Total Activities This Week',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'totalPendingActivityWeek',
            headerName: 'Total Pending This Week',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'options',
            headerName: '',
            sortable: false,
            disableColumnMenu: true,
            headerClassName: 'hiring-table-header',
            align: 'center',
            width: 50,
            renderCell: () => (
                <IconButton
                    onClick={(event) => {
                        event.stopPropagation()
                    }}
                >
                    <MoreVert />
                </IconButton>
            ),
        },
    ]

    useEffect(() => {
        setSearchValue('')
    }, [activityShow])

    return (
        <ActivityListStyles>
            <AgentListStyles>
                {activityShow === 'All Activities' && (
                    <Container>
                        {rowSelectionModel.length === 0 ? (
                            <Stack className="chip-filter-container">
                                <Stack className="chip-container">
                                    <Chip
                                        label="Live"
                                        className={`chip-item ${
                                            currentActivityActiveChip === 'ACTV'
                                                ? 'active'
                                                : ''
                                        }`}
                                        onClick={() =>
                                            handleCurrentActiveTab('ACTV')
                                        }
                                    />
                                    <Chip
                                        label="In Approval"
                                        className={`chip-item ${
                                            currentActivityActiveChip === 'INAP'
                                                ? 'active'
                                                : ''
                                        }`}
                                        onClick={() =>
                                            handleCurrentActiveTab('INAP')
                                        }
                                    />
                                    <Chip
                                        label="Archived"
                                        className={`chip-item ${
                                            currentActivityActiveChip === 'ARCH'
                                                ? 'active'
                                                : ''
                                        }`}
                                        onClick={() =>
                                            handleCurrentActiveTab('ARCH')
                                        }
                                    />
                                    <Divider
                                        flexItem
                                        orientation="vertical"
                                        variant="middle"
                                    />
                                    <Chip
                                        label="Due Today"
                                        className={`chip-item ${
                                            currentActivityActiveChip === 'DUET'
                                                ? 'active'
                                                : ''
                                        }`}
                                        onClick={() =>
                                            handleCurrentActiveTab('DUET')
                                        }
                                    />
                                    <Chip
                                        label="Expired"
                                        className={`chip-item ${
                                            currentActivityActiveChip === 'EXPY'
                                                ? 'active'
                                                : ''
                                        }`}
                                        onClick={() =>
                                            handleCurrentActiveTab('EXPY')
                                        }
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
                                    <Typography variant="button">
                                        {rowSelectionModel.length} selected
                                    </Typography>
                                    <Typography variant="body1">
                                        Available Options:
                                    </Typography>
                                    <Stack className="selected-items-btns">
                                        <Button
                                            className="selected-items-btn"
                                            variant="text"
                                            disableRipple
                                        >
                                            SEND REMINDER
                                        </Button>
                                    </Stack>
                                </Stack>
                                <Box className="selected-items-btns">
                                    <Button
                                        variant="text"
                                        className="selected-items-btn"
                                        disableRipple
                                        onClick={handleDiscardSelection}
                                    >
                                        Discard Selection
                                    </Button>
                                </Box>
                            </Stack>
                        )}

                        {getAgentActivityTypeData.isLoading ? (
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    my: 4,
                                }}
                            >
                                <CircularProgress
                                    sx={{
                                        color: theme.palette.common.white,
                                    }}
                                />
                            </Box>
                        ) : (
                            <Box
                                className="hiring-agent-table-data"
                                sx={{ mb: 2 }}
                            >
                                <DataGrid
                                    rows={searchFilterActivityList}
                                    columns={activityTableColumns}
                                    className="hiring-data-table"
                                    disableVirtualization
                                    pageSizeOptions={[100]}
                                    rowHeight={58}
                                    rowSelectionModel={rowSelectionModel}
                                    onRowSelectionModelChange={(
                                        newRowSelectionModel
                                    ) => {
                                        setRowSelectionModel(
                                            newRowSelectionModel
                                        )
                                    }}
                                    onRowClick={handleRowClick}
                                    checkboxSelection
                                    disableRowSelectionOnClick
                                    hideFooter
                                />
                            </Box>
                        )}

                        <ActivityDrawer
                            activityDrawerOpen={activityDrawerOpen}
                            handleActivityDrawer={handleActivityDrawer}
                            isActivityOpenSection={isActivityOpenSection}
                            handleIsActivityOpen={handleIsActivityOpen}
                        />
                    </Container>
                )}

                {activityShow === 'Activities by Reportees' && (
                    <Container>
                        <Stack className="selected-items-container">
                            <Stack className="selected-items-btns">
                                <Typography variant="button">
                                    83 activities to be closed yet this week
                                    (across 23 agents, and 6 managers)
                                </Typography>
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

                        {getAgentActivityReporteeData.isLoading ? (
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    my: 4,
                                }}
                            >
                                <CircularProgress
                                    sx={{
                                        color: theme.palette.common.white,
                                    }}
                                />
                            </Box>
                        ) : (
                            <Box
                                className="hiring-agent-table-data"
                                sx={{ mb: 2 }}
                            >
                                <DataGrid
                                    rows={searchFilterActivityAccrossReportee}
                                    columns={reporteeActivityTableColumns}
                                    className="hiring-data-table"
                                    disableVirtualization
                                    pageSizeOptions={[100]}
                                    rowHeight={68}
                                    columnHeaderHeight={56}
                                    rowSelectionModel={
                                        reporteeRowSelectionModel
                                    }
                                    onRowSelectionModelChange={(
                                        newRowSelectionModel
                                    ) => {
                                        setReporteeRowSelectionModel(
                                            newRowSelectionModel
                                        )
                                    }}
                                    onRowClick={handleReporteeRowClick}
                                    checkboxSelection
                                    disableRowSelectionOnClick
                                    hideFooter
                                />
                            </Box>
                        )}

                        <ReporteeActivityDrawer
                            reporteeActivityDrawerOpen={
                                reporteeActivityDrawerOpen
                            }
                            handleReporteeActivityDrawer={
                                handleReporteeActivityDrawer
                            }
                        />
                    </Container>
                )}
            </AgentListStyles>
        </ActivityListStyles>
    )
}

const ActivityListStyles = styled(Box)(({ theme }) => ({
    '.error-text': {
        color: theme.palette.common.redWarning,
    },
    '.priority-icons': {
        '& svg': {
            marginLeft: '-8px',
        },
        '&.high-class': {
            color: theme.palette.common.redWarning,
        },
        '&.medium-class': {
            color: theme.palette.error.dark,
        },
        '&.normal-class': {
            color: '#0A5F75',
        },
    },
}))
