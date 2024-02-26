import { Search } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Stack,
    Tab,
    Tabs,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { portfolioData } from './dummyData'

export function PortfolioList({
    dialogFilterPage,
}: {
    dialogFilterPage: string
}) {
    const [value, setValue] = useState(0)

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue)
    }
    return (
        <PortfolioStyled>
            <Box sx={{ width: '100%', pb: 6 }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        aria-label="basic tabs example"
                    >
                        <Tab label="Policies" {...a11yProps(0)} />
                        <Tab label="Mutual Funds" {...a11yProps(1)} />
                        <Tab label="Fixed Deposits" {...a11yProps(2)} />
                    </Tabs>
                </Box>
                <CustomTabPanel value={value} index={0}>
                    <Box>
                        <Typography>Search</Typography>
                        <Card
                            sx={{
                                padding: '10px',
                                marginTop: '5px',
                            }}
                        >
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography>Client Name</Typography>
                                <Search />
                            </Stack>
                        </Card>
                    </Box>
                    {dialogFilterPage === 'ALL' && (
                        <Box>
                            {portfolioData?.map((ele) => (
                                <Card
                                    sx={{
                                        padding: '15px',
                                        margin: '10px 0',
                                    }}
                                    key={ele.name}
                                >
                                    <Box
                                        sx={{
                                            marginBottom: '10px',
                                        }}
                                    >
                                        <Stack
                                            flexDirection="row"
                                            justifyContent="space-between"
                                        >
                                            <Box
                                                sx={{
                                                    background: '#1B4753',
                                                    borderRadius: '40px',
                                                    padding: '5px 15px',
                                                }}
                                            >
                                                <Typography>
                                                    {ele?.policyStatus}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography
                                                    sx={{
                                                        paddingTop: '6px',
                                                    }}
                                                >
                                                    {ele?.uuid}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Box>
                                    <Typography variant="h5">
                                        {ele.insuranceName}
                                    </Typography>
                                    <Box
                                        sx={{
                                            padding: '10px 0',
                                        }}
                                    >
                                        <Typography>{ele.name}</Typography>
                                    </Box>
                                    <Box sx={{ color: '#94A3B8' }}>
                                        <Typography sx={{ fontSize: '12px' }}>
                                            Sold On {ele.date}
                                        </Typography>
                                    </Box>
                                </Card>
                            ))}
                        </Box>
                    )}
                    {dialogFilterPage === 'Renewal' && (
                        <Box>
                            {portfolioData?.map((ele) => (
                                <Card
                                    sx={{
                                        padding: '15px',
                                        margin: '10px 0',
                                    }}
                                    key={ele.name}
                                >
                                    <Box
                                        sx={{
                                            marginBottom: '10px',
                                        }}
                                    >
                                        <Stack
                                            flexDirection="row"
                                            justifyContent="space-between"
                                        >
                                            <Box
                                                sx={{
                                                    background: '#ED4D46',
                                                    borderRadius: '40px',
                                                    padding: '5px 15px',
                                                }}
                                            >
                                                <Typography>
                                                    {ele?.policyStatus}
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <Typography
                                                    sx={{
                                                        paddingTop: '6px',
                                                    }}
                                                >
                                                    {ele?.uuid}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Box>
                                    <Typography variant="h5">
                                        {ele.insuranceName}
                                    </Typography>
                                    <Box
                                        sx={{
                                            padding: '10px 0',
                                        }}
                                    >
                                        <Typography>{ele.name}</Typography>
                                    </Box>
                                    <Box sx={{ color: '#94A3B8' }}>
                                        <Typography sx={{ fontSize: '12px' }}>
                                            Sold On {ele.date}
                                        </Typography>
                                    </Box>
                                    <Box pt={1.5}>
                                        <Stack
                                            flexDirection="row"
                                            justifyContent="space-between"
                                        >
                                            <Button
                                                sx={{
                                                    border: '2px solid #fff',
                                                    background: 'none',
                                                }}
                                            >
                                                SEND PAY. LINK
                                            </Button>
                                            <Button>SEND REMINDER </Button>
                                        </Stack>
                                    </Box>
                                </Card>
                            ))}
                        </Box>
                    )}
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                    Item Two
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                    Item Three
                </CustomTabPanel>
            </Box>
        </PortfolioStyled>
    )
}

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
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
            {value === index && (
                <Box sx={{ p: 2 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    )
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    }
}

const PortfolioStyled = styled(Stack)(({ theme }) => ({}))
