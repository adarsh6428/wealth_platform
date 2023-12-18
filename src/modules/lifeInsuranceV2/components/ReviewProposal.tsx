import { ArrowBack, KeyboardArrowDown, MoreVert } from '@mui/icons-material'
import {
    Collapse,
    Container,
    List,
    ListItemButton,
    Stack,
    useTheme,
} from '@mui/material'
import Box from '@mui/material/Box'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { Header, InfoFooter } from 'src/components'
import { useCountryContext } from 'src/providers'

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props
    const theme = useTheme()

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box
                    sx={{
                        margin: 2,
                    }}
                >
                    {children}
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

export function ReviewProposal() {
    const [value, setValue] = React.useState(0)

    const { symbol } = useCountryContext()
    const navigate = useNavigate()
    const theme = useTheme()
    const [infoPanel, setInfoPanel] = React.useState('info')
    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue)
    }

    return (
        <Container sx={{ padding: 0, height: '100dvh' }}>
            <Stack height="100%">
                <Header
                    options={{
                        text: {
                            title: 'Proposal Form',
                            subtitle: '#XXXXXXX-xxx | Rohan Sharma',
                        },
                        icon: {
                            primary: <ArrowBack />,
                            secondary: <MoreVert />,
                        },
                        iconAction: {
                            primary: () => navigate(-1),
                        },
                    }}
                />
                <Box
                    sx={{
                        backgroundColor: theme.palette.background.paper,
                        padding: 2,
                        fontSize: 20,
                        fontWeight: 'fontWeightBold',
                    }}
                >
                    Review Proposal Form
                </Box>
                <Box sx={{ width: '100%', flex: 1 }}>
                    <Box
                        sx={{
                            borderBottom: 1,
                            borderColor: 'divider',
                            backgroundColor: theme.palette.background.paper,
                            color: 'white',
                        }}
                    >
                        <Tabs
                            value={value}
                            onChange={handleChange}
                            aria-label="Review Proposal Form"
                            centered
                            allowScrollButtonsMobile
                            variant="fullWidth"
                            scrollButtons="auto"
                            sx={{
                                color: 'white',
                                indicatorColor: 'white',
                                borderColor: 'white',
                            }}
                        >
                            <Tab
                                label="Information"
                                {...a11yProps(0)}
                                sx={{ color: 'white' }}
                            />
                            <Tab
                                label="Documents"
                                {...a11yProps(1)}
                                sx={{ color: 'white' }}
                            />
                        </Tabs>
                    </Box>
                    <CustomTabPanel value={value} index={0}>
                        <List>
                            <Box
                                sx={{
                                    p: 2,
                                    backgroundColor:
                                        theme.palette.background.paper,
                                    borderRadius: 5,
                                    marginY: 1,
                                }}
                            >
                                <ListItemButton
                                    onClick={() => setInfoPanel('info')}
                                    sx={{ padding: 0, margin: 0 }}
                                >
                                    <Box
                                        display="flex"
                                        alignContent="center"
                                        alignItems="center"
                                        width="100%"
                                    >
                                        <Box
                                            flexGrow={1}
                                            fontWeight="fontWeightBold"
                                        >
                                            Personal Information
                                        </Box>
                                        {infoPanel !== 'info' && (
                                            <Box flexShrink={1}>
                                                <KeyboardArrowDown />
                                            </Box>
                                        )}
                                    </Box>
                                </ListItemButton>
                                <Collapse in={infoPanel === 'info'}>
                                    <Box mt={2}>Full Name</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Rohan Vikram Sharma
                                    </Box>
                                    <Box mt={2}>Date of Birth</Box>
                                    <Box fontWeight="fontWeightBold">
                                        16/01/1992
                                    </Box>
                                    <Box mt={2}>Gender</Box>
                                    <Box fontWeight="fontWeightBold">Male</Box>
                                    <Box mt={2}>Address</Box>
                                    <Box fontWeight="fontWeightBold">
                                        123, Lorem, ipsum dolor sit amet
                                        consectetur adipisicing elit. Delectus
                                        optio quod numquam cupiditate nisi saepe
                                        doloribus quas hic inventore consequatur
                                        provident placeat suscipit autem, id
                                        eveniet officia ratione, quaerat
                                        voluptatum.
                                    </Box>
                                    <Box mt={2}>Full Name</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Rohan Vikram Sharma
                                    </Box>
                                    <Box mt={2}>Date of Birth</Box>
                                    <Box fontWeight="fontWeightBold">
                                        16/01/1992
                                    </Box>
                                    <Box mt={2}>Gender</Box>
                                    <Box fontWeight="fontWeightBold">Male</Box>
                                </Collapse>
                            </Box>

                            <Box
                                sx={{
                                    p: 2,
                                    backgroundColor:
                                        theme.palette.background.paper,
                                    borderRadius: 5,
                                    marginY: 2,
                                }}
                            >
                                <ListItemButton
                                    onClick={() => setInfoPanel('addInfo')}
                                    sx={{ padding: 0, margin: 0 }}
                                >
                                    <Box
                                        display="flex"
                                        alignContent="center"
                                        alignItems="center"
                                        width="100%"
                                    >
                                        <Box
                                            flexGrow={1}
                                            fontWeight="fontWeightBold"
                                        >
                                            Additional Information
                                        </Box>
                                        {infoPanel !== 'addInfo' && (
                                            <Box flexShrink={1}>
                                                <KeyboardArrowDown />
                                            </Box>
                                        )}
                                    </Box>
                                </ListItemButton>
                                <Collapse in={infoPanel === 'addInfo'}>
                                    <Box mt={2}>Full Name</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Rohan Vikram Sharma
                                    </Box>
                                    <Box mt={2}>Date of Birth</Box>
                                    <Box fontWeight="fontWeightBold">
                                        16/01/1992
                                    </Box>
                                    <Box mt={2}>Gender</Box>
                                    <Box fontWeight="fontWeightBold">Male</Box>
                                    <Box mt={2}>Address</Box>
                                    <Box fontWeight="fontWeightBold">
                                        123, Lorem, ipsum dolor sit amet
                                        consectetur adipisicing elit. Delectus
                                        optio quod numquam cupiditate nisi saepe
                                        doloribus quas hic inventore consequatur
                                        provident placeat suscipit autem, id
                                        eveniet officia ratione, quaerat
                                        voluptatum.
                                    </Box>
                                    <Box mt={2}>Full Name</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Rohan Vikram Sharma
                                    </Box>
                                    <Box mt={2}>Date of Birth</Box>
                                    <Box fontWeight="fontWeightBold">
                                        16/01/1992
                                    </Box>
                                    <Box mt={2}>Gender</Box>
                                    <Box fontWeight="fontWeightBold">Male</Box>
                                </Collapse>
                            </Box>

                            <Box
                                sx={{
                                    p: 2,
                                    backgroundColor:
                                        theme.palette.background.paper,
                                    borderRadius: 5,
                                    marginY: 1,
                                }}
                            >
                                <ListItemButton
                                    onClick={() => setInfoPanel('healthInfo')}
                                    sx={{ padding: 0, margin: 0 }}
                                >
                                    <Box
                                        display="flex"
                                        alignContent="center"
                                        alignItems="center"
                                        width="100%"
                                    >
                                        <Box
                                            flexGrow={1}
                                            fontWeight="fontWeightBold"
                                        >
                                            Health Questions
                                        </Box>
                                        {infoPanel !== 'healthInfo' && (
                                            <Box flexShrink={1}>
                                                <KeyboardArrowDown />
                                            </Box>
                                        )}
                                    </Box>
                                </ListItemButton>
                                <Collapse in={infoPanel === 'healthInfo'}>
                                    <Box mt={2}>Full Name</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Rohan Vikram Sharma
                                    </Box>
                                    <Box mt={2}>Date of Birth</Box>
                                    <Box fontWeight="fontWeightBold">
                                        16/01/1992
                                    </Box>
                                    <Box mt={2}>Gender</Box>
                                    <Box fontWeight="fontWeightBold">Male</Box>
                                    <Box mt={2}>Address</Box>
                                    <Box fontWeight="fontWeightBold">
                                        123, Lorem, ipsum dolor sit amet
                                        consectetur adipisicing elit. Delectus
                                        optio quod numquam cupiditate nisi saepe
                                        doloribus quas hic inventore consequatur
                                        provident placeat suscipit autem, id
                                        eveniet officia ratione, quaerat
                                        voluptatum.
                                    </Box>
                                    <Box mt={2}>Full Name</Box>
                                    <Box fontWeight="fontWeightBold">
                                        Rohan Vikram Sharma
                                    </Box>
                                    <Box mt={2}>Date of Birth</Box>
                                    <Box fontWeight="fontWeightBold">
                                        16/01/1992
                                    </Box>
                                    <Box mt={2}>Gender</Box>
                                    <Box fontWeight="fontWeightBold">Male</Box>
                                </Collapse>
                            </Box>
                        </List>
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={1}>
                        Documents Review
                    </CustomTabPanel>
                </Box>
                <InfoFooter
                    title={`${symbol + (6504).toLocaleString()} /M`}
                    unitText="(inc. taxes)"
                    subtitle="Payable Premium"
                    onClick={() => navigate('/life-insurance/payment-success')}
                />
            </Stack>
        </Container>
    )
}
