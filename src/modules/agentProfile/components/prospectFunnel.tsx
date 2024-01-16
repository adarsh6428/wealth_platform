import {
    Close,
    NavigateNext,
    PhoneOutlined,
    SensorOccupiedOutlined,
    ThumbDownOutlined,
    ThumbUpOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Chip,
    Container,
    Dialog,
    Divider,
    Drawer,
    FormControlLabel,
    IconButton,
    Radio,
    RadioGroup,
    Stack,
    Tab,
    Tabs,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    ChartOptions,
    Legend,
    LinearScale,
    Title,
    Tooltip,
} from 'chart.js'
import { useState } from 'react'
import { Bar, Pie } from 'react-chartjs-2'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { ProspectFunnelFilters } from './prospectFunnelFilters'

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
}

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)
const CustomTabPanel = (props: TabPanelProps) => {
    const { children, value, index, ...other } = props

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box>{children}</Box>}
        </div>
    )
}

export const AgentProspectFunnel = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const [value, setValue] = useState(0)
    const { isMobile, isDesktop } = useViewPort()
    const [showFilterDialog, setShowFilterDialog] = useState<boolean>(false)
    const [isSortDialogOpen, setIsSortDialogOpen] = useState<boolean>(false)

    const handleCloseDialog = () => {
        setShowFilterDialog(false)
    }

    const handleSortDialog = () => {
        setIsSortDialogOpen(!isSortDialogOpen)
    }

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue)
    }

    const options = {
        responsive: true,
        legend: {
            display: false,
        },
        plugins: {
            legend: {
                display: false,
            },
        },
        scales: {
            x: {
                ticks: {
                    color: theme.palette.common.white,
                    maxRotation: 0,
                    minRotation: 0,
                },
            },
            y: {
                // display: false,
                ticks: {
                    color: theme.palette.common.white,
                },
            },
        },
    }

    const labels = ['Prospects', 'Clients', 'Lead', 'Sales']

    const data = {
        labels,

        datasets: [
            {
                data: [86, 45, 32, 24],
                backgroundColor: ['#047857', '#10B981', '#6EE7B7', '#D1FFED'],
            },
        ],
    }

    const pieDataOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    boxWidth: 10,
                    usePointStyle: true,
                    pointStyle: 'circle',
                },
            },
        },
    }

    const pieData = {
        labels: [
            'Not Contacted',
            'Unable to Reach',
            'Interested',
            'Discussion Scheduled',
        ],
        datasets: [
            {
                data: [86, 45, 32, 24],
                backgroundColor: ['#0F172A', '#047857', '#10B981', '#6EE7B7'],
            },
        ],
    }

    return (
        <ProspectFunnelStyles>
            <Header
                options={{
                    text: {
                        title: 'Prospect Funnel',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <Tabs
                value={value}
                onChange={handleChange}
                textColor="secondary"
                indicatorColor="secondary"
                className="tabs"
            >
                <Tab label="Dashboard" className="tab" />
                <Tab label="Listing" className="tab" />
            </Tabs>

            <CustomTabPanel value={value} index={0}>
                <Container sx={{ mt: 3 }}>
                    <Stack className="content-between">
                        <Typography variant="h5">Key Metrics</Typography>
                        <Typography variant="h6">Last Month</Typography>
                    </Stack>

                    <Card className="card-listing-list">
                        <Typography variant="h4">
                            34{' '}
                            <Typography variant="body1" display="inline">
                                / 130
                            </Typography>
                        </Typography>

                        <Typography variant="body1" sx={{ mt: 1 }}>
                            Clients Converted (From Prospects)
                        </Typography>

                        <Chip
                            icon={<ThumbUpOutlined fontSize="small" />}
                            label="Higher than average"
                            color="info"
                            sx={{ mt: 1, background: theme.palette.info.dark }}
                        />
                    </Card>

                    <Card className="card-listing-list">
                        <Typography variant="h4">4d</Typography>

                        <Typography variant="body1" sx={{ mt: 1 }}>
                            Average Conversion Time (Prospect to Client)
                        </Typography>

                        <Chip
                            icon={<ThumbUpOutlined fontSize="small" />}
                            color="info"
                            label="Higher than average"
                            sx={{ mt: 1, background: theme.palette.info.dark }}
                        />
                    </Card>

                    <Stack className="content-between" sx={{ mt: 3, gap: 2 }}>
                        <Typography variant="h4">
                            Prospects Conversion Funnel
                        </Typography>
                        <Typography variant="h6">Last Month</Typography>
                    </Stack>

                    <Card sx={{ mt: 3, p: 2 }}>
                        <Bar options={options} data={data} />

                        <Chip
                            icon={<ThumbDownOutlined fontSize="small" />}
                            color="info"
                            label="Lower than average"
                            sx={{ mt: 1, background: theme.palette.info.dark }}
                        />
                    </Card>

                    <Typography variant="h4" sx={{ mt: 2 }}>
                        Prospect in various stages
                    </Typography>

                    <Card sx={{ mt: 3, p: 2 }}>
                        <Pie
                            data={pieData}
                            options={pieDataOptions as ChartOptions<'pie'>}
                        />
                    </Card>
                </Container>
            </CustomTabPanel>

            <CustomTabPanel value={value} index={1}>
                <Container sx={{ mt: 3 }}>
                    <Stack className="content-container">
                        <Stack display={isDesktop ? 'flex' : 'none'} flex={0.5}>
                            <Typography variant="h4" fontWeight={800}>
                                Filters
                            </Typography>
                            <ProspectFunnelFilters />
                        </Stack>
                        <Box flex={1}>
                            <Card className="card-listing-list">
                                <Typography variant="h5">
                                    Neha Sharma Patel
                                </Typography>

                                <Stack
                                    className="content-between"
                                    sx={{ mt: 1, alignItems: 'flex-end' }}
                                >
                                    <Box>
                                        <Typography
                                            variant="h6"
                                            display="flex"
                                            gap={2}
                                        >
                                            <SensorOccupiedOutlined /> Prospect
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ mt: 0.5 }}
                                        >
                                            Last interacted: Never
                                        </Typography>
                                    </Box>
                                    <IconButton
                                        sx={{
                                            background: theme.palette.info.dark,
                                        }}
                                    >
                                        <PhoneOutlined />
                                    </IconButton>
                                </Stack>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="body2">
                                    Date added: 23rd July, 23; From Manager
                                    Assignment
                                </Typography>
                            </Card>

                            <Card className="card-listing-list">
                                <Typography variant="h5">
                                    Akash Arjun Menon
                                </Typography>

                                <Stack
                                    className="content-between"
                                    sx={{ mt: 1, alignItems: 'flex-end' }}
                                >
                                    <Box>
                                        <Typography
                                            variant="h6"
                                            display="flex"
                                            gap={2}
                                        >
                                            <SensorOccupiedOutlined /> Prospect
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ mt: 0.5 }}
                                        >
                                            Last interacted: Yesterday
                                        </Typography>
                                    </Box>
                                    <IconButton
                                        sx={{
                                            background: theme.palette.info.dark,
                                        }}
                                    >
                                        <PhoneOutlined />
                                    </IconButton>
                                </Stack>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="body2">
                                    Date added: 23rd July, 23; From Manager
                                    Assignment
                                </Typography>
                            </Card>

                            <Card className="card-listing-list">
                                <Typography variant="h5">
                                    Devika Deepak Iyer
                                </Typography>

                                <Stack
                                    className="content-between"
                                    sx={{ mt: 1, alignItems: 'flex-end' }}
                                >
                                    <Box>
                                        <Typography
                                            variant="h6"
                                            display="flex"
                                            gap={2}
                                        >
                                            <SensorOccupiedOutlined /> Prospect
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ mt: 0.5 }}
                                        >
                                            Last interacted: Yesterday
                                        </Typography>
                                    </Box>
                                    <IconButton
                                        sx={{
                                            background: theme.palette.info.dark,
                                        }}
                                    >
                                        <PhoneOutlined />
                                    </IconButton>
                                </Stack>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="body2">
                                    Date added: 23rd July, 23; From Manager
                                    Assignment
                                </Typography>
                            </Card>

                            <Card className="card-listing-list">
                                <Typography variant="h5">
                                    Neha Sharma Patel
                                </Typography>

                                <Stack
                                    className="content-between"
                                    sx={{ mt: 1, alignItems: 'flex-end' }}
                                >
                                    <Box>
                                        <Typography
                                            variant="h6"
                                            display="flex"
                                            gap={2}
                                        >
                                            <SensorOccupiedOutlined /> Prospect
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ mt: 0.5 }}
                                        >
                                            Last interacted: Never
                                        </Typography>
                                    </Box>
                                    <IconButton
                                        sx={{
                                            background: theme.palette.info.dark,
                                        }}
                                    >
                                        <PhoneOutlined />
                                    </IconButton>
                                </Stack>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="body2">
                                    Date added: 23rd July, 23; From Manager
                                    Assignment
                                </Typography>
                            </Card>

                            <Card className="card-listing-list">
                                <Typography variant="h5">
                                    Neha Sharma Patel
                                </Typography>

                                <Stack
                                    className="content-between"
                                    sx={{ mt: 1, alignItems: 'flex-end' }}
                                >
                                    <Box>
                                        <Typography
                                            variant="h6"
                                            display="flex"
                                            gap={2}
                                        >
                                            <SensorOccupiedOutlined /> Prospect
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ mt: 0.5 }}
                                        >
                                            Last interacted: Never
                                        </Typography>
                                    </Box>
                                    <IconButton
                                        sx={{
                                            background: theme.palette.info.dark,
                                        }}
                                    >
                                        <PhoneOutlined />
                                    </IconButton>
                                </Stack>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="body2">
                                    Date added: 23rd July, 23; From Manager
                                    Assignment
                                </Typography>
                            </Card>

                            <Card className="card-listing-list">
                                <Typography variant="h5">
                                    Neha Sharma Patel
                                </Typography>

                                <Stack
                                    className="content-between"
                                    sx={{ mt: 1, alignItems: 'flex-end' }}
                                >
                                    <Box>
                                        <Typography
                                            variant="h6"
                                            display="flex"
                                            gap={2}
                                        >
                                            <SensorOccupiedOutlined /> Prospect
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{ mt: 0.5 }}
                                        >
                                            Last interacted: Never
                                        </Typography>
                                    </Box>
                                    <IconButton
                                        sx={{
                                            background: theme.palette.info.dark,
                                        }}
                                    >
                                        <PhoneOutlined />
                                    </IconButton>
                                </Stack>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="body2">
                                    Date added: 23rd July, 23; From Manager
                                    Assignment
                                </Typography>
                            </Card>

                            <Box sx={{ mt: 4, mb: 12, textAlign: 'center' }}>
                                <Button variant="text">
                                    Next Page <NavigateNext />
                                </Button>
                            </Box>
                        </Box>
                    </Stack>

                    {!isDesktop && (
                        <Stack className="footer-buttons">
                            <Button
                                className="btn"
                                variant="text"
                                onClick={() => setShowFilterDialog(true)}
                            >
                                Filter
                            </Button>
                            <Divider
                                orientation="vertical"
                                variant="middle"
                                flexItem
                                color="white"
                            />
                            <Button
                                className="btn"
                                variant="text"
                                onClick={() => handleSortDialog()}
                            >
                                Sort
                            </Button>
                        </Stack>
                    )}
                </Container>

                <Dialog
                    open={showFilterDialog}
                    onClose={handleCloseDialog}
                    fullScreen={isMobile}
                    PaperProps={{
                        style: {
                            background: theme.palette.background.default,
                        },
                    }}
                >
                    <Header
                        disableBack
                        options={{
                            icon: {
                                secondary: <Close />,
                            },
                            iconAction: {
                                secondary: () => {
                                    handleCloseDialog()
                                },
                            },
                            text: {
                                title: 'Filters - Mutual Funds',
                            },
                        }}
                    />
                    <Box sx={{ p: 3 }}>
                        <ProspectFunnelFilters />
                    </Box>
                </Dialog>

                <Drawer
                    open={isSortDialogOpen}
                    onClose={handleSortDialog}
                    anchor="bottom"
                    PaperProps={{
                        style: {
                            borderRadius: '20px',
                            padding: '12px',
                            margin: '16px',
                            background: theme.palette.primary.dark,
                        },
                    }}
                >
                    <Stack
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 2,
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <Typography
                            variant="h4"
                            sx={{ flex: 1, fontWeight: '700' }}
                        >
                            Sort By
                        </Typography>
                        <IconButton onClick={handleSortDialog} type="button">
                            <Close />
                        </IconButton>
                    </Stack>

                    <RadioGroup name="sort-group">
                        <FormControlLabel
                            value="Date Assigned / Added"
                            control={<Radio color="secondary" />}
                            sx={{
                                '& .MuiButtonBase-root': {
                                    color: 'common.white',
                                },
                                marginRight: 0,
                                padding: '8px 0',
                            }}
                            label="Date Assigned / Added"
                        />

                        <Divider />

                        <FormControlLabel
                            value="Last Interacted"
                            control={<Radio color="secondary" />}
                            sx={{
                                '& .MuiButtonBase-root': {
                                    color: 'common.white',
                                },
                            }}
                            label="Last Interacted"
                        />
                    </RadioGroup>
                </Drawer>
            </CustomTabPanel>
        </ProspectFunnelStyles>
    )
}

const ProspectFunnelStyles = styled(Box)(({ theme }) => ({
    '.tabs': {
        borderBottom: `2px solid ${theme.palette.common.white}`,
        '& .tab': {
            color: theme.palette.common.white,
            flex: 1,
        },
    },
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    '.card-listing-list': {
        padding: theme.spacing(2),
        marginTop: theme.spacing(2),
    },
    '.content-container': {
        display: 'flex',
        flexDirection: 'row',
        gap: theme.spacing(2),
        width: '100%',
        minHeight: '100vh',
    },
    '.footer-buttons': {
        background: theme.palette.common.black,
        gap: theme.spacing(1.5),
        bottom: 0,
        left: 0,
        right: 0,
        padding: theme.spacing(2),
        alignItems: 'center',
        flexDirection: 'row',
        position: 'fixed',
        justifyContent: 'center',
        marginTop: 0,
        [theme.breakpoints.up('md')]: {
            position: 'relative',
            justifyContent: 'flex-end',
            marginTop: theme.spacing(2),
        },
        '& .btn': {
            flex: 1,
            fontSize: 14,
            color: theme.palette.common.white,
        },
    },
}))
