import { SearchOutlined } from '@mui/icons-material'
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
import { DataGrid } from '@mui/x-data-grid'
import { useSearchParams } from 'react-router-dom'
import { AgentDrawer } from '.'
import { useMasterAgentData } from '..'

interface Label {
    labelCode: string
    labelCount: number
}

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

const CustomFooter = ({
    pageSize,
    agentRowsCount,
    // currentTab,
}: {
    pageSize: string
    agentRowsCount: Label[] | undefined
    // currentTab: string
}) => {
    const [searchParams, setSearchParams] = useSearchParams()

    const updateURLParams = (key: string, value: string) => {
        searchParams.set(key, value)
        setSearchParams(searchParams)
    }

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 0',
            }}
        >
            <Box>
                {searchParams.get('page') !== '0' && (
                    <Button
                        variant="text"
                        color="primary"
                        onClick={() => {
                            updateURLParams(
                                'page',
                                (
                                    parseInt(
                                        searchParams.get('page') ?? '0',
                                        10
                                    ) - 1
                                ).toString()
                            )
                        }}
                    >
                        Previous Page
                    </Button>
                )}
            </Box>

            {(parseInt(searchParams.get('page') ?? '0', 10) + 1) *
                parseInt(pageSize, 10) <
                (searchParams.get('category') === 'ALL'
                    ? agentRowsCount
                          ?.filter((entry) => entry.labelCode !== 'AREJ')
                          .reduce(
                              (total, entry) => total + (entry.labelCount ?? 0),
                              0
                          ) ?? 0
                    : agentRowsCount?.find(
                          (rows) =>
                              rows.labelCode === searchParams.get('category')
                      )?.labelCount ?? 0) && (
                <Button
                    variant="text"
                    color="primary"
                    onClick={() => {
                        updateURLParams(
                            'page',
                            (
                                parseInt(searchParams.get('page') ?? '0', 10) +
                                1
                            ).toString()
                        )
                        console.log(
                            (
                                parseInt(searchParams.get('page') ?? '0', 10) +
                                1
                            ).toString()
                        )
                    }}
                >
                    Next Pagesad
                </Button>
            )}
        </Box>
    )
}

export const HiringAgent = () => {
    const theme = useTheme()
    const [searchParams, setSearchParams] = useSearchParams()

    const {
        tabValue,
        handleChange,
        agentRowsCount,
        handleCurrentHiringActiveChip,
        // currentTab,
        TabsData,
        searchValue,
        handleSearchValue,
        getAgentMasterData,
        sortedHiringAgentData,
        agentTableColumns,
        handleRowClick,
        pageSize,
        hiringUserDrawerOpen,
        handleHiringUserDrawer,
        currentSelectedAgent,
        handleisKycDetailsOpen,
        isKycDetailsOpen,
        isBankDetailsOpen,
        handleIsBankDetailsOpen,
    } = useMasterAgentData()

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
                                            searchParams.get('category') ===
                                            'ALL'
                                                ? theme.palette.info.main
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
                                                searchParams.get('category') ===
                                                tabItem.id
                                                    ? theme.palette.info.main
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
                                    slots={{
                                        footer: () => (
                                            <CustomFooter
                                                pageSize={pageSize}
                                                agentRowsCount={agentRowsCount}
                                                // currentTab={currentTab}
                                            />
                                        ),
                                    }}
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
                                    slots={{
                                        footer: () => (
                                            <CustomFooter
                                                pageSize={pageSize}
                                                agentRowsCount={agentRowsCount}
                                                // currentTab={currentTab}
                                            />
                                        ),
                                    }}
                                />
                            </Box>
                        )}
                    </TabPanel>
                </TabContext>
                <AgentDrawer
                    hiringUserDrawerOpen={hiringUserDrawerOpen}
                    handleHiringUserDrawer={handleHiringUserDrawer}
                    agentDetailsId={currentSelectedAgent}
                    handleisKycDetailsOpen={handleisKycDetailsOpen}
                    isKycDetailsOpen={isKycDetailsOpen}
                    isBankDetailsOpen={isBankDetailsOpen}
                    handleIsBankDetailsOpen={handleIsBankDetailsOpen}
                />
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
            background: theme.palette.common.lightThemeBlue,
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
        color: theme.palette.common.lightThemeBlue,
        '& .MuiChip-icon': {
            color: theme.palette.common.lightThemeBlue,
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
            background: theme.palette.common.darkBlue,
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
