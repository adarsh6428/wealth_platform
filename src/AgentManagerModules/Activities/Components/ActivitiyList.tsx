import {
    MoreVert,
    PriorityHighOutlined,
    SearchOutlined,
} from '@mui/icons-material'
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
import { SetStateAction, useState } from 'react'
import { AgentListStyles } from 'src/AgentManagerModules'
import { convertTimestamp } from 'src/utilities/helpers/dateStdToReqFormat'
import { activityListData } from './Activity.constant'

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
    const [currentHiringActiveChip, setCurrentHiringActiveChip] =
        useState<string>('ACTV')
    const [searchValue, setSearchValue] = useState<string>('')
    const [rowSelectionModel, setRowSelectionModel] =
        useState<GridRowSelectionModel>([])

    const handleDiscardSelection = () => {
        setRowSelectionModel([])
    }

    const handleCurrentActiveTab = (value: string) => {
        setCurrentHiringActiveChip(value)
    }

    const handleRowClick = (rowData: GridRowParams) => {
        console.log(rowData)
    }

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const agentTableColumns: GridColDef[] = [
        {
            field: 'activityType',
            headerName: 'Activity Type',
            sortable: true,
            disableColumnMenu: true,
            minWidth: 220,
            headerClassName: 'hiring-table-header',
            renderCell: (params) => (
                <Stack>
                    <Typography className="name">
                        {params.row.activityType}
                    </Typography>
                    <Typography className="user-id">{params.row.id}</Typography>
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
            renderCell: (params) => {
                const priorityIcons = []
                const priorityClass =
                    params.row.priority === 1
                        ? 'normal-class'
                        : params.row.priority === 2
                          ? 'medium-class'
                          : params.row.priority === 3
                            ? 'high-class'
                            : ''

                // eslint-disable-next-line no-plusplus
                for (let i = 0; i < params.row.priority; i++) {
                    priorityIcons.push(<PriorityHighOutlined key={i} />)
                }

                return (
                    <div className={`priority-icons ${priorityClass}`}>
                        {priorityIcons}
                    </div>
                )
            },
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

    return (
        <ActivityListStyles>
            <AgentListStyles>
                <Container>
                    {rowSelectionModel.length === 0 ? (
                        <Stack className="chip-filter-container">
                            <Stack className="chip-container">
                                <Chip
                                    label="Live"
                                    className={`chip-item ${
                                        currentHiringActiveChip === 'ACTV'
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
                                        currentHiringActiveChip === 'INAP'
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
                                        currentHiringActiveChip === 'ARCH'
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
                                        currentHiringActiveChip === 'DUET'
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
                                        currentHiringActiveChip === 'EXPY'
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
                                <Typography className="title-text">
                                    {rowSelectionModel.length} selected
                                </Typography>
                                <Typography>Available Options:</Typography>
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
                            rows={activityListData}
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
                            onRowClick={handleRowClick}
                            checkboxSelection
                            disableRowSelectionOnClick
                            slots={{
                                footer: () => <CustomFooter />,
                            }}
                        />
                    </Box>
                </Container>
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
