import { Close, FilterList } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Dialog,
    Divider,
    Drawer,
    FormControlLabel,
    IconButton,
    MenuItem,
    Radio,
    RadioGroup,
    Select,
    Stack,
    Tab,
    Tabs,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { agentSalesData } from './dummyData'

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
}

export function AgentSales() {
    const navigate = useNavigate()
    const theme = useTheme()
    const [value, setValue] = useState(0)
    const [isSortDialogOpen, setIsSortDialogOpen] = useState<boolean>(false)
    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue)
    }
    const [isProfileDetailsDialogOpen, setIsProfileDetailsDialogOpen] =
        useState<boolean>(false)

    const handleProfileDialogOpen = () => {
        setIsProfileDetailsDialogOpen(!isProfileDetailsDialogOpen)
    }

    const handleSortDialog = () => {
        setIsSortDialogOpen(!isSortDialogOpen)
    }
    return (
        <AgentSaleStyles>
            <Header
                options={{
                    text: {
                        title: 'Sales',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                        secondary: () => handleSortDialog(),
                    },
                    icon: {
                        secondary: <FilterList />,
                    },
                }}
            />
            <Box sx={{ width: '100%' }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        aria-label="basic tabs example"
                    >
                        <Tab label="All" {...a11yProps(0)} />
                        <Tab label="Life" {...a11yProps(1)} />
                        <Tab label="Health" {...a11yProps(2)} />
                        <Tab label="Motor" {...a11yProps(3)} />
                        <Tab label="Mutual Fund" {...a11yProps(4)} />
                    </Tabs>
                </Box>
                <CustomTabPanel value={value} index={0}>
                    {agentSalesData.map((ele) => (
                        <Card className="card-listing-list" key={ele.name}>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="h5">{ele.name}</Typography>
                                <Typography
                                    fontWeight={400}
                                    fontSize={11}
                                    pt={1}
                                >
                                    {ele.date}
                                </Typography>
                            </Stack>

                            <Typography fontWeight={400} fontSize={11} pt={1}>
                                Life Insurance
                            </Typography>
                            <Divider sx={{ my: 2 }} />
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="body1">
                                    {ele.insuranceType}
                                </Typography>
                                <Typography variant="body1">
                                    {ele.deposite}
                                </Typography>
                            </Stack>
                            <Typography variant="body2">
                                Add-ons ({ele.addOn})
                            </Typography>

                            <Box sx={{ textAlign: 'center', py: 2 }}>
                                <Typography
                                    variant="body1"
                                    className="see-details"
                                >
                                    SEE DETAILS
                                </Typography>
                            </Box>
                        </Card>
                    ))}
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                    Item Two
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                    Item Three
                </CustomTabPanel>
                <CustomTabPanel value={value} index={3}>
                    Item Four
                </CustomTabPanel>
                <CustomTabPanel value={value} index={4}>
                    Item Five
                </CustomTabPanel>
            </Box>
            <Drawer
                open={isSortDialogOpen}
                onClose={handleSortDialog}
                anchor="bottom"
                PaperProps={{
                    style: {
                        borderRadius: '20px',
                        padding: '12px',
                        margin: '16px',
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
                        value="Sum Assured - High to Low"
                        control={<Radio color="secondary" />}
                        sx={{
                            '& .MuiButtonBase-root': {
                                color: 'common.white',
                            },
                            marginRight: 0,
                            padding: '8px 0',
                        }}
                        label="Date - Newest to Oldest"
                    />

                    <Divider />

                    <FormControlLabel
                        value="Premium - Low to High"
                        control={<Radio color="secondary" />}
                        sx={{
                            '& .MuiButtonBase-root': {
                                color: 'common.white',
                            },
                        }}
                        label="Date - Oldest to Newest"
                    />

                    <Divider />

                    <FormControlLabel
                        value="Premium - Low to High"
                        control={<Radio color="secondary" />}
                        sx={{
                            '& .MuiButtonBase-root': {
                                color: 'common.white',
                            },
                        }}
                        label="Earnings - Highest to Lowest"
                        // onClick={handleProfileDialogOpen}
                    />
                </RadioGroup>
            </Drawer>

            <Dialog
                open={isProfileDetailsDialogOpen}
                onClose={handleProfileDialogOpen}
                fullWidth
                PaperProps={{ style: { padding: theme.spacing(3) } }}
            >
                <Stack
                    sx={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                    }}
                >
                    <Typography variant="h5" sx={{ pt: 1 }}>
                        Date Range
                    </Typography>
                    <IconButton onClick={handleProfileDialogOpen}>
                        <Close />
                    </IconButton>
                </Stack>
                <Box>
                    <Typography
                        variant="body2"
                        sx={{ fontSize: '14px', mt: 2, mb: 1, fontWeight: 700 }}
                    >
                        Date Range
                    </Typography>
                    <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={10}
                        label="Age"
                        fullWidth
                    >
                        <MenuItem value={10}>Ten</MenuItem>
                        <MenuItem value={20}>Twenty</MenuItem>
                        <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                </Box>

                <Stack flexDirection="row" justifyContent="space-between">
                    <Button
                        sx={{
                            mt: 2,
                            background: 'none',
                            color: theme.palette.info.light,
                        }}
                    >
                        CANCEL
                    </Button>
                    <Button sx={{ mt: 2 }}>SAVE</Button>
                </Stack>
            </Dialog>
        </AgentSaleStyles>
    )
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    )
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    }
}

const AgentSaleStyles = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    '.card-listing-list': {
        padding: theme.spacing(2),
        marginTop: theme.spacing(2),
    },
    '.see-details': {
        color: theme.palette.info.light,
        fontWeight: 700,
    },
}))
