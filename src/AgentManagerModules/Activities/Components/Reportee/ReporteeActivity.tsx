import { MoreVert, SearchOutlined } from '@mui/icons-material'
import {
    Box,
    CircularProgress,
    Container,
    IconButton,
    OutlinedInput,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import {
    DataGrid,
    GridColDef,
    GridRowParams,
    GridRowSelectionModel,
} from '@mui/x-data-grid'
import { SetStateAction, useState } from 'react'
import { useAgentManagerContext } from 'src/providers'
import { ReporteeActivityDrawer, useAgentActivityReporteeData } from '../..'
import { DueComponent } from '../Common'

export const ReporteeActivity = () => {
    const theme = useTheme()
    const [reporteeActivityDrawerOpen, setReporteeActivityDrawerOpen] =
        useState<boolean>(false)
    const [isActivityOpen, setIsActivityOpen] = useState<boolean>(false)
    const [reporteeRowSelectionModel, setReporteeRowSelectionModel] =
        useState<GridRowSelectionModel>([])
    const [reporteeSearch, setReporteeSearch] = useState<string>('')

    const { setReporteeAgentActive } = useAgentManagerContext()
    const { agentActivityReporteeData, getAgentActivityReporteeData } =
        useAgentActivityReporteeData()

    const handleReporteeActivityDrawer = () => {
        setReporteeActivityDrawerOpen(!reporteeActivityDrawerOpen)
        setIsActivityOpen(false)
    }

    const handleReporteeRowClick = (rowData: GridRowParams) => {
        handleReporteeActivityDrawer()
        setReporteeAgentActive(rowData.row.userId)
    }

    const handleReporteeSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setReporteeSearch(event.target.value)
    }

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
                    aria-label="Options"
                >
                    <MoreVert />
                </IconButton>
            ),
        },
    ]

    const searchFilterActivityAccrossReportee =
        agentActivityReporteeData.filter((activity) =>
            activity.agentName
                .toLowerCase()
                .includes(reporteeSearch.toLowerCase())
        )

    return (
        <Container>
            <Stack className="selected-items-container">
                <Stack className="selected-items-btns">
                    <Typography variant="button">
                        {`${agentActivityReporteeData.reduce(
                            (total, agent) =>
                                total + agent.totalPendingActivityWeek,
                            0
                        )}
                        activities to be closed yet this week (across
                        ${agentActivityReporteeData.length} agents)`}
                    </Typography>
                </Stack>
                <Stack className="filter-search-container">
                    <OutlinedInput
                        type="text"
                        placeholder="search"
                        className="search-item"
                        value={reporteeSearch}
                        onChange={handleReporteeSearchValue}
                        endAdornment={
                            <IconButton aria-label="Search Button">
                                <SearchOutlined />
                            </IconButton>
                        }
                        inputProps={{
                            'aria-label': 'Search Input',
                        }}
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
                <Box className="hiring-agent-table-data" sx={{ mb: 2 }}>
                    <DataGrid
                        rows={searchFilterActivityAccrossReportee}
                        columns={reporteeActivityTableColumns}
                        className="hiring-data-table"
                        disableVirtualization
                        pageSizeOptions={[100]}
                        rowHeight={68}
                        columnHeaderHeight={56}
                        rowSelectionModel={reporteeRowSelectionModel}
                        onRowSelectionModelChange={(newRowSelectionModel) => {
                            setReporteeRowSelectionModel(newRowSelectionModel)
                        }}
                        onRowClick={handleReporteeRowClick}
                        checkboxSelection
                        disableRowSelectionOnClick
                        hideFooter
                    />
                </Box>
            )}

            <ReporteeActivityDrawer
                reporteeActivityDrawerOpen={reporteeActivityDrawerOpen}
                handleReporteeActivityDrawer={handleReporteeActivityDrawer}
                isActivityOpen={isActivityOpen}
                setIsActivityOpen={setIsActivityOpen}
            />
        </Container>
    )
}
