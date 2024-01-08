import {
    NotificationsActiveOutlined,
    SearchOutlined,
} from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Button,
    Chip,
    CircularProgress,
    Container,
    IconButton,
    OutlinedInput,
    Stack,
    Tab,
    styled,
    useTheme,
} from '@mui/material'
import { DataGrid, GridColDef, GridRowParams } from '@mui/x-data-grid'
import { SetStateAction, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { useAgentManagerStore } from 'src/providers/authAgentManager'
import { useMasterAgentData, useSendOnboarding } from '../Hooks'
import { AgentDrawer } from './AgentDrawer'

export type StatusColors = {
    'New User': string
    'Approval Pending': string
    'Onboarding Started': string
    'Documentation Pending': string
}

export const chipStatusColors: StatusColors = {
    'New User': '#355323',
    'Approval Pending': '#671A1A',
    'Onboarding Started': '#45716B',
    'Documentation Pending': '#154466',
}

export const HiringAgent = () => {
    const theme = useTheme()
    const [searchParams, setSearchParams] = useSearchParams()
    const [tabValue, setTabValue] = useState<string>('1')
    const [searchValue, setSearchValue] = useState<string>('')

    const [hiringUserDrawerOpen, setHiringUserDrawerOpen] =
        useState<boolean>(false)
    const [currentSelectedAgent, setCurrentSelectedAgent] =
        useState<string>('1')
    const [currentTab, setCurrentTab] = useState<string>(
        searchParams.get('category') || 'ALL'
    )

    const { triggerSendOnboarding } = useSendOnboarding()
    const { updateAgentDetail } = useUpdateAgent()
    const { agentLoggedInData } = useAgentManagerStore()

    const { masterAgentData, getAgentMasterData, agentRowsCount } =
        useMasterAgentData()

    const fetchGetAgentMasterData = () => {
        getAgentMasterData.mutate({
            pageName: 'HIRING',
            stageCode: currentTab,
            pageIndex: '0',
            pageSize: '100',
            loggedUserID: agentLoggedInData?.userid ?? '',
        })
    }

    useEffect(
        () => {
            fetchGetAgentMasterData()
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [currentTab, agentLoggedInData?.userid]
    )

    const handleSearchValue = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleCurrentHiringActiveChip = (chipValue: string) => {
        setCurrentTab(chipValue)
        updateURLParams('category', chipValue)
    }

    const handleHiringUserDrawer = () => {
        setHiringUserDrawerOpen(!hiringUserDrawerOpen)
    }

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        updateURLParams('tab', newValue === '1' ? 'active' : 'disqualified')
        setTabValue(newValue)
    }

    const TabsData = [
        {
            name: 'New Lead',
            id: 'NEW',
        },
        {
            name: 'Onboarding Started',
            id: 'ONBD',
        },
        {
            name: 'Documentation Pending',
            id: 'DP',
        },
        {
            name: 'Approval Pending',
            id: 'APED',
        },
    ]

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
                params.row.stageName === 'New User' ? (
                    <Button
                        variant="text"
                        className="blue-text"
                        onClick={(event: { stopPropagation: () => void }) => {
                            event.stopPropagation()
                            triggerSendOnboarding(
                                'ONBD',
                                params.row.userId ?? ''
                            )
                            updateAgentDetail.mutate(
                                {
                                    userId: params.row.userId ?? '',
                                    loggedUserID: params.row.userId ?? '',
                                    stagecode: 'ONBD',
                                },
                                {
                                    onSuccess: () => {
                                        fetchGetAgentMasterData()
                                    },
                                }
                            )
                        }}
                    >
                        Send Form
                    </Button>
                ) : (
                    <NotificationsActiveOutlined
                        onClick={(event: { stopPropagation: () => void }) => {
                            event.stopPropagation()
                        }}
                        className="blue-text"
                    />
                ),
        },
    ]

    const sortedHiringAgentData =
        currentTab === 'ALL'
            ? masterAgentData.filter(
                  (employee) =>
                      employee.firstName
                          .toLowerCase()
                          .includes(searchValue.toLowerCase()) ||
                      employee.lastName
                          .toLowerCase()
                          .includes(searchValue.toLowerCase())
              )
            : masterAgentData.filter(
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

        if (searchParams.get('category') === 'ALL') {
            setCurrentTab('ALL')
        } else if (searchParams.get('category') === 'NEW') {
            setCurrentTab('NEW')
        }

        if (searchParams.get('ref')) {
            fetchGetAgentMasterData()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams])

    return (
        <HiringAgentStyle>
            <Container>
                <TabContext value={tabValue}>
                    <TabList
                        onChange={handleChange}
                        aria-label="Agent Manager Tabs"
                        className="hiring-tabs-container"
                    >
                        <Tab
                            label={`Active (${
                                agentRowsCount
                                    ?.filter(
                                        (entry) => entry.labelCode !== 'AREJ'
                                    )
                                    .reduce(
                                        (total, entry) =>
                                            total + entry.labelCount,
                                        0
                                    ) ?? '0'
                            })`}
                            onClick={() => handleCurrentHiringActiveChip('ALL')}
                            className="hiring-tabs"
                            value="1"
                        />
                        <Tab
                            label={`Disqualified (${
                                agentRowsCount?.find(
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
                                    label={`All (${
                                        agentRowsCount
                                            ?.filter(
                                                (entry) =>
                                                    entry.labelCode !== 'AREJ'
                                            )
                                            .reduce(
                                                (total, entry) =>
                                                    total + entry.labelCount,
                                                0
                                            ) ?? '0'
                                    })`}
                                    sx={{
                                        background:
                                            currentTab === 'ALL'
                                                ? '#009CC5'
                                                : theme.palette.background
                                                      .paper,
                                    }}
                                    onClick={() =>
                                        handleCurrentHiringActiveChip('ALL')
                                    }
                                />

                                {TabsData.map((tabItem) => (
                                    <Chip
                                        key={tabItem.id}
                                        label={`${tabItem.name} (${
                                            agentRowsCount?.find(
                                                (rows: { labelCode: string }) =>
                                                    rows.labelCode ===
                                                    tabItem.id
                                            )?.labelCount ?? '0'
                                        }) `}
                                        sx={{
                                            background:
                                                currentTab === tabItem.id
                                                    ? '#009CC5'
                                                    : theme.palette.background
                                                          .paper,
                                        }}
                                        onClick={() =>
                                            handleCurrentHiringActiveChip(
                                                tabItem.id
                                            )
                                        }
                                    />
                                ))}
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
                        )}
                    </TabPanel>

                    <TabPanel className="tab" value="2">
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
                        )}
                    </TabPanel>
                </TabContext>
                {hiringUserDrawerOpen && (
                    <AgentDrawer
                        hiringUserDrawerOpen={hiringUserDrawerOpen}
                        handleHiringUserDrawer={handleHiringUserDrawer}
                        agentDetailsId={currentSelectedAgent}
                        fetchGetAgentMasterData={fetchGetAgentMasterData}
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
