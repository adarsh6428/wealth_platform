import {
    BorderColor,
    Delete,
    FileUploadOutlined,
    OpenInFull,
} from '@mui/icons-material'
import {
    Box,
    Card,
    Divider,
    IconButton,
    Stack,
    Tab,
    Tabs,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useLoginStore } from 'src/providers'

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
}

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
            {value === index && (
                <Box sx={{ p: 2 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    )
}

export const AgentProfileDetails = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { userLoggedInData } = useLoginStore()

    const [value, setValue] = useState(0)

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue)
    }

    return (
        <>
            <Header
                options={{
                    text: {
                        title: 'Santosh Vijay Kumar',
                    },
                    icon: {
                        secondary: <BorderColor />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                        secondary: () =>
                            navigate(
                                `/${userLoggedInData?.userid}/agent-profile/edit`
                            ),
                    },
                }}
            />

            <Card>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    textColor="secondary"
                    indicatorColor="secondary"
                    sx={{
                        borderBottom: `2px solid ${theme.palette.common.white}`,
                    }}
                >
                    <Tab
                        label="Info"
                        style={{
                            color: theme.palette.common.white,
                            flex: 1,
                        }}
                    />
                    <Tab
                        label="Documents"
                        style={{
                            color: theme.palette.common.white,
                            flex: 1,
                        }}
                    />
                </Tabs>
                <CustomTabPanel value={value} index={0}>
                    <Typography variant="h5">Agent Details</Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        Full Name
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        Santosh Vijay Kumar
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        ARN
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        39413-139310A
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        Joined On
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        23rd July, 23
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        Reports To
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        Ashish Sanjay Mishra
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="h5">Identity Documents</Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        PAN
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        GJMDP2042X
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        Aadhaar
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        1394 1303 5464
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="h5">Address</Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        Address
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        123, Mittal Tower, C Wing, 12th Floor Nariman Point,
                        Mumbai, Maharashtra, 400 021.
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="h5">Bank Details</Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        Bank Account Number
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        4294 9134 1391
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="body2">IFSC Number</Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        HDFC023004031
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="body2">MICR</Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        3492409240
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="body2">Bank Name</Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        HDFC Bank
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="body2">Account Holder Name</Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        SANTOSH VIJAY KUMAR
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="h5">Nominee Details</Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        Nominee Name
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        Anjali Santosh Kumar
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="body2">
                        Relationship with Agent
                    </Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        Wife
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="body2">Identity Document</Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        Aadhaar
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="body2">Document Number</Typography>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 700, fontSize: '16px' }}
                    >
                        0493 9131 0019
                    </Typography>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                    <Stack
                        flexDirection="row"
                        alignItems="flex-start"
                        justifyContent="space-between"
                    >
                        <Stack gap={1}>
                            <Typography variant="h5">Aadhaar ID</Typography>
                            <Typography variant="body2">
                                Fetched on 1st July, 23
                            </Typography>
                        </Stack>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton>
                                <OpenInFull />
                            </IconButton>
                            <IconButton>
                                <Delete />
                            </IconButton>
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Stack
                        flexDirection="row"
                        alignItems="flex-start"
                        justifyContent="space-between"
                    >
                        <Stack gap={1}>
                            <Typography variant="h5">PAN</Typography>
                            <Typography variant="body2">
                                Fetched on 1st July, 23
                            </Typography>
                        </Stack>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton>
                                <OpenInFull />
                            </IconButton>
                            <IconButton>
                                <Delete />
                            </IconButton>
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Stack
                        flexDirection="row"
                        alignItems="flex-start"
                        justifyContent="space-between"
                    >
                        <Stack gap={1}>
                            <Typography variant="h5">Voting ID</Typography>
                            <Typography variant="body2">
                                Uploaded on 1st July, 23
                            </Typography>
                        </Stack>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton>
                                <OpenInFull />
                            </IconButton>
                            <IconButton>
                                <Delete />
                            </IconButton>
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Stack
                        flexDirection="row"
                        alignItems="flex-start"
                        justifyContent="space-between"
                    >
                        <Stack gap={1}>
                            <Typography variant="h5">
                                Driving License
                            </Typography>
                            <Typography variant="body2">
                                Uploaded on 1st July, 23
                            </Typography>
                        </Stack>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton>
                                <OpenInFull />
                            </IconButton>
                            <IconButton>
                                <Delete />
                            </IconButton>
                        </Stack>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Stack
                        flexDirection="row"
                        alignItems="flex-start"
                        justifyContent="space-between"
                    >
                        <Stack gap={1}>
                            <Typography variant="h5">
                                Latest Electricity Bill
                            </Typography>
                            <Typography variant="body2">
                                Uploaded on 1st July, 23
                            </Typography>
                        </Stack>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton>
                                <OpenInFull />
                            </IconButton>
                            <IconButton>
                                <Delete />
                            </IconButton>
                        </Stack>
                    </Stack>
                    <Divider sx={{ my: 2 }} />

                    <Stack
                        flexDirection="row"
                        alignItems="flex-start"
                        justifyContent="space-between"
                    >
                        <Stack gap={1}>
                            <Typography variant="h5">
                                Rental Agreement
                            </Typography>
                            <Typography variant="body2" color="error">
                                Requested yesterday
                            </Typography>
                        </Stack>
                        <Stack flexDirection="row" gap={2}>
                            <IconButton>
                                <FileUploadOutlined />
                            </IconButton>
                        </Stack>
                    </Stack>
                </CustomTabPanel>
            </Card>
        </>
    )
}
