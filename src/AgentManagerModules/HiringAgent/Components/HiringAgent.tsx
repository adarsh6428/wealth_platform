import FilterListIcon from '@mui/icons-material/FilterList'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Chip,
    CircularProgress,
    Container,
    IconButton,
    OutlinedInput,
    Stack,
    Tab,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { DataGrid, GridColDef, GridRowParams } from '@mui/x-data-grid'
import { SetStateAction, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAgentHiringData } from '../Hooks'
import { AgentDrawer } from './AgentDrawer'

export type StatusColors = {
    'New User': string
    'KYC Completed': string
    'Onboarding Started': string
    'Documentation Pending': string
}

export const chipStatusColors: StatusColors = {
    'New User': '#355323',
    'KYC Completed': '#671A1A',
    'Onboarding Started': '#45716B',
    'Documentation Pending': '#154466',
}

export const HiringAgent = () => {
    const theme = useTheme()
    const [searchParams, setSearchParams] = useSearchParams()
    const [tabValue, setTabValue] = useState<string>('1')
    const [searchValue, setSearchValue] = useState<string>('')
    // const [currentHiringActiveChip, setCurrentHiringActiveChip] =
    //     useState<string>('All')
    const [hiringUserDrawerOpen, setHiringUserDrawerOpen] =
        useState<boolean>(false)
    const [currentSelectedAgent, setCurrentSelectedAgent] =
        useState<string>('1')

    const {
        hiringAgentDataAPI,
        getAgentHiringData,
        hiringRowsCount,
        stageCode,
        setStageCode,
        pageSize,
    } = useAgentHiringData()

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleCurrentHiringActiveChip = (chipValue: string) => {
        setStageCode(chipValue)
        updateURLParams('category', chipValue)
    }

    const handleHiringUserDrawer = () => {
        setHiringUserDrawerOpen(!hiringUserDrawerOpen)
    }

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        updateURLParams('tab', newValue === '1' ? 'active' : 'disqualified')
        setTabValue(newValue)
    }

    const agentTableColumns: GridColDef[] = [
        {
            field: 'name',
            headerName: 'Name',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
            minWidth: 180,
            valueGetter: (params) =>
                `${params.row.firstName} ${params.row.lastName}`,
        },
        {
            field: 'stageName',
            headerName: 'Status',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            minWidth: 150,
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
            field: 'roleName',
            headerName: 'Role',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            minWidth: 150,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'confidenceScore',
            headerName: 'Confidence Score',
            sortable: true,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
            renderCell: (params) =>
                params.value.length === 0 ? (
                    '-'
                ) : (
                    <Chip
                        label={params.value}
                        sx={{
                            background:
                                params.value <= 30
                                    ? '#ff7777'
                                    : params.value > 30 && params.value <= 60
                                      ? '#846C17'
                                      : '#268653',
                        }}
                    />
                ),
        },
        {
            field: 'isMailSent',
            headerName: '',
            sortable: false,
            disableColumnMenu: true,
            flex: 2,
            minWidth: 120,
            headerClassName: 'hiring-table-header',
            align: 'right',
            renderCell: (params) =>
                params.value ? (
                    <NotificationsActiveOutlinedIcon className="blue-text" />
                ) : (
                    <Typography className="blue-text">SEND FORM</Typography>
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
                <IconButton>
                    <MoreVertIcon />
                </IconButton>
            ),
        },
    ]

    const sortedHiringAgentData =
        stageCode === 'ALL'
            ? hiringAgentDataAPI.filter(
                  (employee) =>
                      employee.firstName
                          .toLowerCase()
                          .includes(searchValue.toLowerCase()) ||
                      employee.lastName
                          .toLowerCase()
                          .includes(searchValue.toLowerCase())
              )
            : hiringAgentDataAPI.filter(
                  (employee) =>
                      employee.firstName
                          .toLowerCase()
                          .includes(searchValue.toLowerCase()) ||
                      employee.lastName
                          .toLowerCase()
                          .includes(searchValue.toLowerCase())
              )

    const handleRowClick = (agentData: GridRowParams) => {
        setCurrentSelectedAgent(agentData.id.toString())
        handleHiringUserDrawer()
    }

    const updateURLParams = (key: string, value: string) => {
        searchParams.set(key, value)
        setSearchParams(searchParams)
    }

    useEffect(() => {
        if (searchParams.get('tab') === 'active') {
            setTabValue('1')
        } else if (searchParams.get('tab') === 'disqualified') {
            setTabValue('2')
        }
    }, [searchParams, setStageCode])

    return (
        <HiringAgentStyle>
            <Container>
                {getAgentHiringData.isLoading ? (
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
                    <TabContext value={tabValue}>
                        <TabList
                            onChange={handleChange}
                            aria-label="Agent Manager Tabs"
                            className="hiring-tabs-container"
                        >
                            <Tab
                                label={`Active (${hiringRowsCount?.reduce(
                                    (sum, item) => sum + item.labelCount,
                                    0
                                )})`}
                                onClick={() =>
                                    handleCurrentHiringActiveChip('ALL')
                                }
                                className="hiring-tabs"
                                value="1"
                            />
                            <Tab
                                label={`Disqualified (${
                                    hiringRowsCount?.find(
                                        (rows) => rows.labelCode === 'AREJ'
                                    )?.labelCount ?? '0'
                                })`}
                                onClick={() =>
                                    handleCurrentHiringActiveChip('AREJ')
                                }
                                className="hiring-tabs"
                                value="2"
                            />
                        </TabList>

                        <TabPanel className="tab" value="1">
                            <Stack className="chip-filter-container">
                                <Stack className="chip-container">
                                    <Chip
                                        label={`All (${hiringRowsCount?.reduce(
                                            (sum, item) =>
                                                sum + item.labelCount,
                                            0
                                        )})`}
                                        sx={{
                                            background:
                                                stageCode === 'ALL'
                                                    ? '#009CC5'
                                                    : theme.palette.background
                                                          .paper,
                                        }}
                                        onClick={() =>
                                            handleCurrentHiringActiveChip('ALL')
                                        }
                                    />

                                    <Chip
                                        label={`New Lead (${
                                            hiringRowsCount?.find(
                                                (rows) =>
                                                    rows.labelCode === 'NEW'
                                            )?.labelCount ?? '0'
                                        }) `}
                                        sx={{
                                            background:
                                                stageCode === 'NEW'
                                                    ? '#009CC5'
                                                    : theme.palette.background
                                                          .paper,
                                        }}
                                        onClick={() =>
                                            handleCurrentHiringActiveChip('NEW')
                                        }
                                    />
                                    <Chip
                                        label={`Onboarding Started (${
                                            hiringRowsCount?.find(
                                                (rows) =>
                                                    rows.labelCode === 'ONBD'
                                            )?.labelCount ?? '0'
                                        }) `}
                                        sx={{
                                            background:
                                                stageCode === 'ONBD'
                                                    ? '#009CC5'
                                                    : theme.palette.background
                                                          .paper,
                                        }}
                                        onClick={() =>
                                            handleCurrentHiringActiveChip(
                                                'ONBD'
                                            )
                                        }
                                    />
                                    <Chip
                                        label={`Documentation Pending (${
                                            hiringRowsCount?.find(
                                                (rows) =>
                                                    rows.labelCode === 'DP'
                                            )?.labelCount ?? '0'
                                        })`}
                                        sx={{
                                            background:
                                                stageCode === 'DP'
                                                    ? '#009CC5'
                                                    : theme.palette.background
                                                          .paper,
                                        }}
                                        onClick={() =>
                                            handleCurrentHiringActiveChip('DP')
                                        }
                                    />
                                    <Chip
                                        label={`Approval Pending (${
                                            hiringRowsCount?.find(
                                                (rows) =>
                                                    rows.labelCode === 'APED'
                                            )?.labelCount ?? '0'
                                        })`}
                                        sx={{
                                            background:
                                                stageCode === 'APED'
                                                    ? '#009CC5'
                                                    : theme.palette.background
                                                          .paper,
                                        }}
                                        onClick={() =>
                                            handleCurrentHiringActiveChip(
                                                'APED'
                                            )
                                        }
                                    />
                                </Stack>

                                <Stack className="filter-search-container">
                                    <Chip
                                        label="Filters"
                                        icon={<FilterListIcon />}
                                        className="filter-chip-item"
                                    />

                                    <OutlinedInput
                                        type="text"
                                        placeholder="search"
                                        className="search-item"
                                        value={searchValue}
                                        onChange={handleSearchValue}
                                        endAdornment={
                                            <IconButton>
                                                <SearchOutlinedIcon />
                                            </IconButton>
                                        }
                                    />
                                </Stack>
                            </Stack>

                            <Box className="hiring-agent-table-data">
                                <DataGrid
                                    rows={sortedHiringAgentData}
                                    columns={agentTableColumns}
                                    className="hiring-data-table"
                                    onRowClick={(rowData) =>
                                        handleRowClick(rowData)
                                    }
                                    disableVirtualization
                                    pageSizeOptions={[pageSize]}
                                    disableRowSelectionOnClick
                                />
                            </Box>
                        </TabPanel>

                        <TabPanel className="tab" value="2">
                            <Box className="hiring-agent-table-data">
                                <DataGrid
                                    rows={sortedHiringAgentData}
                                    columns={agentTableColumns}
                                    className="hiring-data-table"
                                    onRowClick={(rowData) =>
                                        handleRowClick(rowData)
                                    }
                                    disableVirtualization
                                    pageSizeOptions={[100]}
                                    disableRowSelectionOnClick
                                />
                            </Box>
                        </TabPanel>
                    </TabContext>
                )}
                {hiringUserDrawerOpen && (
                    <AgentDrawer
                        hiringUserDrawerOpen={hiringUserDrawerOpen}
                        handleHiringUserDrawer={handleHiringUserDrawer}
                        agentDetailsId={currentSelectedAgent}
                    />
                )}
            </Container>
        </HiringAgentStyle>
    )
}

const HiringAgentStyle = styled(Box)(({ theme }) => ({
    '.hiring-tabs-container': {
        color: theme.palette.background.default,
        borderBottom: '1px solid #0A5F75',
        marginTop: theme.spacing(1),
        '& .MuiTabs-indicator': {
            background: '#1CC7F4',
        },
    },
    '.hiring-tabs': {
        color: theme.palette.common.white,
        '&.Mui-selected': {
            color: theme.palette.info.main,
        },
    },
    '.tab': {
        padding: theme.spacing(1),
    },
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
            background: theme.palette.background.paper,
        },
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
    '.hiring-data-table': {
        border: 0,
        height: 'auto',
        borderColor: 'unset',
        '& .MuiDataGrid-row ': {
            background: theme.palette.background.paper,
            marginTop: theme.spacing(0.5),
            marginBottom: theme.spacing(0.5),
            border: 0,
            borderRadius: theme.spacing(2),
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
    },
    '.blue-text': {
        color: theme.palette.info.main,
    },
    '.MuiDataGrid-virtualScrollerRenderZone': {
        position: 'static',
    },
    '.MuiDataGrid-virtualScrollerContent': {
        height: 'auto !important',
    },
    '.MuiDataGrid-columnHeaders': {
        background: theme.palette.background.paper,
        border: 0,
        borderRadius: theme.spacing(2),
        marginBottom: theme.spacing(0.5),
        paddingLeft: theme.spacing(1),
        paddingRight: theme.spacing(1),
    },
    '.hiring-agent-table-data': {
        marginTop: '2em',
        width: '100%',
    },
}))
