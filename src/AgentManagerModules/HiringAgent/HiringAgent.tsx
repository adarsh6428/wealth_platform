import { Close } from '@mui/icons-material'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import FilterListIcon from '@mui/icons-material/FilterList'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Chip,
    Container,
    Divider,
    Drawer,
    Grid,
    IconButton,
    InputAdornment,
    Stack,
    Tab,
    TextField,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { DataGrid, GridColDef, GridRowParams } from '@mui/x-data-grid'
import { useState } from 'react'
import { hiringAgentData } from './hiring.constants'

export const HiringAgent = () => {
    const theme = useTheme()
    const [tabValue, setTabValue] = useState('1')
    const [currentHiringActiveChip, setCurrentHiringActiveChip] =
        useState('All')
    const [hiringUserDrawerOpen, setHiringUserDrawerOpen] =
        useState<boolean>(false)
    const [currentSelectedAgent, setCurrentSelectedAgent] = useState<number>(1)

    const handleCurrentHiringActiveChip = (chipValue: string) => {
        setCurrentHiringActiveChip(chipValue)
    }

    const handleHiringUserDrawer = () => {
        setHiringUserDrawerOpen(!hiringUserDrawerOpen)
    }

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
        setTabValue(newValue)
    }

    type StatusColors = {
        'New Lead': string
        'Approval Pending': string
        'Onboarding Started': string
        'Documentation Pending': string
    }

    const chipStatusColors: StatusColors = {
        'New Lead': '#355323',
        'Approval Pending': '#671A1A',
        'Onboarding Started': '#45716B',
        'Documentation Pending': '#154466',
    }

    const agentTableColumns: GridColDef[] = [
        {
            field: 'name',
            headerName: 'Name',
            sortable: true,
            disableColumnMenu: true,
            flex: 4,
            headerClassName: 'hiring-table-header',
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
            field: 'role',
            headerName: 'Role',
            sortable: true,
            disableColumnMenu: true,
            flex: 3,
            headerClassName: 'hiring-table-header',
        },
        {
            field: 'confidenceScore',
            headerName: 'Confidence Score',
            sortable: true,
            disableColumnMenu: true,
            flex: 2,
            headerClassName: 'hiring-table-header',
            renderCell: (params) =>
                params.value.length === 0 ? '-' : params.value,
        },
        {
            field: 'isMailSent',
            headerName: '',
            sortable: false,
            disableColumnMenu: true,
            flex: 2,
            headerClassName: 'hiring-table-header',
            align: 'right',
            renderCell: (params) =>
                params.value ? (
                    <NotificationsActiveOutlinedIcon className="table-text" />
                ) : (
                    <Typography className="table-text">SEND FORM</Typography>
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
            renderCell: () => <MoreVertIcon />,
        },
    ]

    const uniqueStatuses = Array.from(
        new Set(hiringAgentData.map((employee) => employee.status))
    ).filter((status) => status !== 'Disqualified')

    const RenderChips = uniqueStatuses.map((status) => {
        const statusCount = hiringAgentData.filter(
            (employee) => employee.status === status
        ).length

        return (
            <Chip
                key={status}
                label={`${status} (${statusCount})`}
                className=""
                sx={{
                    background:
                        currentHiringActiveChip === status
                            ? '#009CC5'
                            : theme.palette.background.paper,
                }}
                onClick={() => handleCurrentHiringActiveChip(status)}
            />
        )
    })

    const sortedHiringAgentData =
        currentHiringActiveChip === 'All'
            ? hiringAgentData.filter(
                  (employee) => employee.status !== 'Disqualified'
              )
            : hiringAgentData.filter(
                  (employee) => employee.status === currentHiringActiveChip
              )

    const agentDetails = hiringAgentData.filter(
        (agent) => agent.id === currentSelectedAgent
    )[0]

    const handleRowClick = (agentData: GridRowParams) => {
        setCurrentSelectedAgent(parseInt(agentData.id as string, 10))
        handleHiringUserDrawer()
    }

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
                                hiringAgentData.filter(
                                    (employee) =>
                                        employee.status !== 'Disqualified'
                                ).length
                            })`}
                            className="hiring-tabs"
                            value="1"
                        />
                        <Tab
                            label={`Disqualified (${
                                hiringAgentData.filter(
                                    (employee) =>
                                        employee.status === 'Disqualified'
                                ).length
                            })`}
                            className="hiring-tabs"
                            value="2"
                        />
                    </TabList>

                    <TabPanel className="tab" value="1">
                        <Stack className="chip-filter-container">
                            <Stack className="chip-container">
                                <Chip
                                    label={`All (${
                                        hiringAgentData.filter(
                                            (employee) =>
                                                employee.status !==
                                                'Disqualified'
                                        ).length
                                    })`}
                                    sx={{
                                        background:
                                            currentHiringActiveChip === 'All'
                                                ? '#009CC5'
                                                : theme.palette.background
                                                      .paper,
                                    }}
                                    onClick={() =>
                                        handleCurrentHiringActiveChip('All')
                                    }
                                />
                                {RenderChips}
                            </Stack>

                            <Stack className="filter-search-container">
                                <Chip
                                    label="Filters"
                                    icon={<FilterListIcon />}
                                    className="filter-chip-item"
                                />

                                <TextField
                                    hiddenLabel
                                    id="filled-hidden-label-normal"
                                    placeholder="Search"
                                    variant="filled"
                                    className="search-item"
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <SearchOutlinedIcon />
                                            </InputAdornment>
                                        ),
                                    }}
                                />

                                {/* <OutlinedInput
                                    type="text"
                                    placeholder="search"
                                    className="search-item"
                                    endAdornment={
                                        <IconButton>
                                            <SearchOutlinedIcon />
                                        </IconButton>
                                    }
                                /> */}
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
                                pageSizeOptions={[25]}
                                disableRowSelectionOnClick
                            />

                            <Drawer
                                open={hiringUserDrawerOpen}
                                onClose={handleHiringUserDrawer}
                                anchor="right"
                                PaperProps={{
                                    sx: {
                                        background: theme.palette.common.black,
                                        padding: '20px',
                                        width: '100%',
                                        maxWidth: '400px',
                                    },
                                }}
                                sx={{
                                    '& > .MuiBackdrop-root': {
                                        background: 'none',
                                    },
                                }}
                            >
                                <Stack
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        gap: theme.spacing(2),
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Typography>More Details</Typography>
                                    <IconButton
                                        onClick={handleHiringUserDrawer}
                                        type="button"
                                    >
                                        <Close />
                                    </IconButton>
                                </Stack>

                                <Stack
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        gap: theme.spacing(2),
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Typography>
                                        {agentDetails?.name}
                                    </Typography>
                                    <Chip
                                        label={agentDetails?.status}
                                        sx={{
                                            background:
                                                chipStatusColors[
                                                    agentDetails.status as keyof StatusColors
                                                ] || null,
                                        }}
                                    />
                                </Stack>

                                <Box>
                                    <Stack
                                        flexDirection="row"
                                        alignItems="center"
                                        display="flex"
                                        gap={2}
                                    >
                                        <IconButton>
                                            <PhoneOutlinedIcon />
                                        </IconButton>
                                        <Typography>
                                            {agentDetails.phone}
                                        </Typography>
                                    </Stack>
                                    <Divider />
                                    <Stack
                                        flexDirection="row"
                                        alignItems="center"
                                        display="flex"
                                        gap={2}
                                    >
                                        <IconButton>
                                            <EmailOutlinedIcon />
                                        </IconButton>
                                        <Typography>
                                            {agentDetails.email}
                                        </Typography>
                                    </Stack>
                                </Box>

                                <Box>
                                    <Typography>
                                        Why do they want to join WealthRight?
                                    </Typography>
                                    <Typography>
                                        {agentDetails.whyTheyWantToJoin}
                                    </Typography>

                                    <Grid
                                        container
                                        spacing={1}
                                        sx={{ marginTop: 2 }}
                                    >
                                        <Grid xs={6} item>
                                            <Typography>
                                                Requested Role
                                            </Typography>
                                            <Typography
                                                sx={{
                                                    fontSize: '14px',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    display: '-webkit-box',
                                                    webkitLineClamp: 1,
                                                    webkitBoxOrient: 'vertical',
                                                }}
                                            >
                                                {agentDetails.role}
                                            </Typography>
                                        </Grid>
                                        <Grid xs={6} item>
                                            <Typography>Source</Typography>
                                            <Typography
                                                sx={{
                                                    fontSize: '14px',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: '1',
                                                    WebkitBoxOrient: 'vertical',
                                                }}
                                            >
                                                {agentDetails.source}
                                            </Typography>
                                        </Grid>
                                        <Grid xs={6} item>
                                            <Typography>
                                                Originated On
                                            </Typography>
                                            <Typography
                                                sx={{
                                                    fontSize: '14px',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: '1',
                                                    WebkitBoxOrient: 'vertical',
                                                }}
                                            >
                                                {agentDetails.originSource}
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                </Box>

                                <Stack
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        gap: theme.spacing(2),
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Typography>Confidence Score</Typography>
                                    <Chip
                                        label={agentDetails.confidenceScore}
                                        sx={{
                                            background:
                                                chipStatusColors[
                                                    agentDetails.status as keyof StatusColors
                                                ] || null,
                                        }}
                                    />
                                </Stack>
                            </Drawer>
                        </Box>
                    </TabPanel>

                    <TabPanel className="tab" value="2">
                        Item Two
                    </TabPanel>
                </TabContext>
            </Container>
        </HiringAgentStyle>
    )
}

const HiringAgentStyle = styled(Box)(({ theme }) => ({
    '.hiring-tabs-container': {
        color: theme.palette.background.default,
        borderBottom: '1px solid #0A5F75',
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
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    '.chip-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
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
        paddingLeft: theme.spacing(1.5),
        paddingRight: theme.spacing(0.5),
        '& input': {
            padding: 0,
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
    '.table-text': {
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
