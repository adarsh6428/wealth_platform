import { MoreVert, SearchOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Chip,
    Container,
    Divider,
    IconButton,
    OutlinedInput,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import {
    DataGrid,
    GridColDef,
    GridRowParams,
    GridRowSelectionModel,
} from '@mui/x-data-grid'
import { SetStateAction, useEffect, useState } from 'react'
import { AgentListStyles } from 'src/AgentManagerModules'
import { useViewPort } from 'src/hooks'
import { useAgentManagerContext } from 'src/providers'
import { convertTimestamp } from 'src/utilities/helpers/dateStdToReqFormat'
import {
    ActivityDrawer,
    DueComponent,
    PriorityIcons,
    ReporteeActivityDrawer,
    activityAccrossReportee,
    activityListData,
} from '.'

const CustomFooter = () => (
    <Box
        sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 0',
        }}
    >
        <Box>
            <Button variant="text" color="primary">
                Previous Page
            </Button>
        </Box>

        <Button variant="text" color="primary">
            Next Page
        </Button>
    </Box>
)

type StatusColors = {
    open: string
    partial: string
    closed: string
}

const chipStatusColors: StatusColors = {
    open: '#671A1A',
    partial: '#846C17',
    closed: '#45716B',
}

export const ActivityList = () => {
    const [currentActivityActiveChip, setCurrentActivityActiveChip] =
        useState<string>('ACTV')
    const [searchValue, setSearchValue] = useState<string>('')
    const [rowSelectionModel, setRowSelectionModel] =
        useState<GridRowSelectionModel>([])
    const [reporteeRowSelectionModel, setReporteeRowSelectionModel] =
        useState<GridRowSelectionModel>([])

    const [activityDrawerOpen, setActivityDrawerOpen] = useState<boolean>(false)
    const [activitySelected, setActivitySelected] = useState<number>(0)
    const [isActivityDetailsOpen, setIsActivityDetailsOpen] =
        useState<boolean>(false)

    const [reporteeActivityDrawerOpen, setReporteeActivityDrawerOpen] =
        useState<boolean>(false)

    const { activityShow } = useAgentManagerContext()
    const { isMobile } = useViewPort()
    const handleDiscardSelection = () => {
        setRowSelectionModel([])
    }

    const handleCurrentActiveTab = (value: string) => {
        setCurrentActivityActiveChip(value)
    }

    const handleIsActivityDetailsOpen = () => {
        setIsActivityDetailsOpen(!isActivityDetailsOpen)
    }

    const handleRowClick = (rowData: GridRowParams) => {
        handleActivityDrawer()
        setActivitySelected(rowData.row.id)
    }

    const handleReporteeRowClick = () => {
        handleReporteeActivityDrawer()
    }

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleActivityDrawer = () => {
        setActivityDrawerOpen(!activityDrawerOpen)
        setIsActivityDetailsOpen(false)
    }

    const handleReporteeActivityDrawer = () => {
        setReporteeActivityDrawerOpen(!reporteeActivityDrawerOpen)
    }

    const searchFilterActivityList = activityListData.filter((activity) =>
        activity.activityType.toLowerCase().includes(searchValue.toLowerCase())
    )

    const searchFilterActivityAccrossReportee = activityAccrossReportee.filter(
        (activity) =>
            activity.firstName
                .toLowerCase()
                .includes(searchValue.toLowerCase()) ||
            activity.lastName.toLowerCase().includes(searchValue.toLowerCase())
    )

    const activityTableColumns: GridColDef[] = [
        {
            field: 'activityType',
            headerName: 'Activity Type',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 220,
            flex: 4,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Stack>
                    <Typography variant="h6">
                        {params.row.activityType}
                    </Typography>
                    <Typography variant="body2" className="user-id">
                        {params.row.id}
                    </Typography>
                </Stack>
            ),
        },
        {
            field: 'assignedBy',
            headerName: 'Assigned By',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 140,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'startDate',
            headerName: 'Start Date',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => convertTimestamp(params.row.startDate),
        },
        {
            field: 'endDate',
            headerName: 'End Date',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => {
                const today = new Date()
                const cellClassName =
                    params.row.endDate &&
                    new Date(params.row.endDate).getDate() ===
                        today.getDate() &&
                    new Date(params.row.endDate).getMonth() ===
                        today.getMonth() &&
                    new Date(params.row.endDate).getFullYear() ===
                        today.getFullYear()
                        ? 'error-text'
                        : ''

                return (
                    <div className={cellClassName}>
                        {convertTimestamp(params.row.endDate)}
                    </div>
                )
            },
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
            field: 'comments',
            headerName: 'Comments',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'status',
            headerName: 'Status',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 100,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    sx={{
                        background:
                            chipStatusColors[
                                params.value as keyof StatusColors
                            ] || null,
                    }}
                />
            ),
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
            field: 'name',
            headerName: 'Agent Name',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 220,
            flex: 4,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Stack>
                    <Typography variant="button" className="name">
                        {`${params.row.firstName} ${params.row.lastName}`}
                    </Typography>
                    <Typography variant="body2" className="user-id">
                        {params.row.id}
                    </Typography>
                </Stack>
            ),
        },
        {
            field: 'designation',
            headerName: 'Designation',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'completeDue',
            headerName: 'Total Due Date',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <DueComponent
                    taskOpen={params.row.completeDue}
                    totalTasks={params.row.totalDue}
                />
            ),
        },
        {
            field: 'totalActivites',
            headerName: 'Total Activities This Week',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'pendingWork',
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
                {activityShow === 'by Activity Type' && (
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

                        <Box className="hiring-agent-table-data">
                            <DataGrid
                                rows={searchFilterActivityList}
                                columns={activityTableColumns}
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
                                onRowClick={handleRowClick}
                                checkboxSelection
                                disableRowSelectionOnClick
                                slots={{
                                    footer: () => <CustomFooter />,
                                }}
                            />
                        </Box>

                        <ActivityDrawer
                            activityDrawerOpen={activityDrawerOpen}
                            handleActivityDrawer={handleActivityDrawer}
                            activitySelected={activitySelected}
                            isActivityDetailsOpen={isActivityDetailsOpen}
                            handleIsActivityDetailsOpen={
                                handleIsActivityDetailsOpen
                            }
                        />
                    </Container>
                )}

                {activityShow === 'Across Reportees' && (
                    <Container>
                        <Stack
                            className="selected-items-container"
                            sx={{
                                flexDirection: isMobile
                                    ? 'column !important'
                                    : 'inherit',
                            }}
                        >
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

                        <Box className="hiring-agent-table-data">
                            <DataGrid
                                rows={searchFilterActivityAccrossReportee}
                                columns={reporteeActivityTableColumns}
                                className="hiring-data-table"
                                disableVirtualization
                                pageSizeOptions={[100]}
                                rowHeight={68}
                                columnHeaderHeight={56}
                                rowSelectionModel={reporteeRowSelectionModel}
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
                                slots={{
                                    footer: () => <CustomFooter />,
                                }}
                            />
                        </Box>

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
