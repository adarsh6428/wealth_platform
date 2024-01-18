import { useTheme } from '@emotion/react'
import { DescriptionOutlined, OpenInFull } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    IconButton,
    Stack,
    Tab,
    Tabs,
    TextField,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ProfileBankDetails } from 'src/AgentManagerModules'
import { Header } from 'src/components'

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
}

export function AgentInfo() {
    const navigate = useNavigate()
    const theme = useTheme()
    const [value, setValue] = useState(0)
    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue)
    }
    const personalInfo = [
        {
            label: 'Full Name',
            value: 'SANTOSH VIJAY KUMAR',
        },
        {
            label: 'Date of Birth',
            value: '01-MAR-1992',
        },
        {
            label: 'Gender',
            value: 'Male',
        },
        {
            label: 'Address',
            value: 'Nariman Point, Mumbai, Maharashtra 400 021 (from PAN)',
        },
    ]
    const panAdharInfo = [
        {
            label: 'PAN',
            value: 'DUFJJ9233C',
        },
        {
            label: 'Aadhaar Number',
            value: '1331 9130 1931',
        },
        {
            label: 'Aadhaar Link Status',
            value: 'Linked',
        },
        {
            label: 'Aadhaar Match Status',
            value: 'Matched',
        },
    ]
    const document = [
        {
            label: 'Aadhaar Card',
        },
        {
            label: 'PAN Card',
        },
        {
            label: 'IRDAI Agent Pre-Licensing Certificate',
        },
        {
            label: 'IC-38 Certification',
        },
        {
            label: 'Motor Insurance Agent Exam (MIAE)',
        },
    ]
    return (
        <AgentInfoStyles>
            <Header
                options={{
                    text: {
                        title: 'Santosh Vijay Kumar',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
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
                        <Tab label="Info" {...a11yProps(0)} />
                        <Tab label="Documents" {...a11yProps(1)} />
                        <Tab label="Bank A/Cs" {...a11yProps(2)} />
                    </Tabs>
                </Box>
                <CustomTabPanel value={value} index={0}>
                    <Stack
                        direction="row"
                        gap={2}
                        alignItems="center"
                        sx={{ pb: 2 }}
                    >
                        <Box
                            component="img"
                            // src={profilePhoto}
                            borderRadius="100%"
                            height={60}
                            width={60}
                            border="2px solid white"
                            // onClick={() =>
                            //     openFilePreview({
                            //         files: [
                            //             {
                            //                 id: 'userDocId',
                            //                 path: profilePhoto,
                            //             },
                            //         ],
                            //     })
                            // }
                        />
                        <Button variant="text" component="label">
                            Retake / Re-upload photo
                            <VisuallyHiddenInput
                                accept="image/*"
                                id="upload-photo"
                                type="file"
                                // onChange={(e) => {
                                //     if (e.target.files) {
                                //         handlePostProfilePhoto(
                                //             e.target.files[0]
                                //         )
                                //     }
                                // }}
                            />
                        </Button>
                    </Stack>

                    <Stack
                        direction="column"
                        gap={0.8}
                        key={value}
                        sx={{ py: 0.5 }}
                    >
                        <Typography variant="body1" color="common.lightgrey">
                            Agent ID
                        </Typography>
                        <Typography variant="h6"> 1342424525 </Typography>
                    </Stack>

                    <Stack
                        direction="column"
                        gap={0.8}
                        key={value}
                        sx={{ py: 0.5 }}
                    >
                        <Typography variant="body1" color="common.lightgrey">
                            Date of Joining
                        </Typography>
                        <Typography variant="h6">07-NOV-2024</Typography>
                    </Stack>

                    <Box sx={{ py: 2 }}>
                        <Typography fontSize={24} fontWeight={800}>
                            Personal Details
                        </Typography>
                    </Box>

                    {personalInfo.map(({ label, value }) => (
                        <Stack
                            direction="column"
                            gap={0.8}
                            key={value}
                            sx={{ py: 0.5 }}
                        >
                            <Typography
                                variant="body1"
                                color="common.lightgrey"
                            >
                                {label}
                            </Typography>
                            <Typography variant="h6">{value}</Typography>
                        </Stack>
                    ))}

                    <Box sx={{ py: 2 }}>
                        <Typography fontSize={24} fontWeight={800}>
                            Contact Details
                        </Typography>
                    </Box>
                    <Box>
                        <Typography fontWeight={700}>Phone</Typography>
                        <TextField
                            placeholder="Phone No"
                            fullWidth
                            sx={{
                                background: '#1B4753',
                                my: 0.5,
                                borderRadius: '12px',
                            }}
                        />
                    </Box>
                    <Box>
                        <Typography fontWeight={700}>Email</Typography>
                        <TextField
                            placeholder="Email"
                            fullWidth
                            sx={{
                                background: '#1B4753',
                                my: 0.5,
                                borderRadius: '12px',
                            }}
                        />
                    </Box>

                    <Box sx={{ py: 2 }}>
                        <Typography fontSize={24} fontWeight={800}>
                            PAN & Aadhaar Details
                        </Typography>
                    </Box>

                    {panAdharInfo.map(({ label, value }) => (
                        <Stack
                            direction="column"
                            gap={0.8}
                            key={value}
                            sx={{ py: 0.5 }}
                        >
                            <Typography
                                variant="body1"
                                color="common.lightgrey"
                            >
                                {label}
                            </Typography>
                            <Typography variant="h6">{value}</Typography>
                        </Stack>
                    ))}

                    <Box sx={{ mt: 2 }}>
                        <Button fullWidth>SAVE CHANGES</Button>
                    </Box>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                    {document.map((item) => (
                        <Box key={item.label}>
                            <Box sx={{ my: 1.5 }}>
                                <Typography fontSize={18} fontWeight={800}>
                                    {item.label}
                                </Typography>
                            </Box>
                            <Card sx={{ p: 2, borderRadius: '18px' }}>
                                <IconButton
                                    sx={{
                                        borderRadius: '60px',
                                        background: '#009CC5',
                                        p: 1,
                                    }}
                                >
                                    <DescriptionOutlined />
                                </IconButton>
                                <Stack
                                    flexDirection="row"
                                    justifyContent="space-between"
                                    sx={{ mt: 1 }}
                                >
                                    <Typography>IMG939131.jpg</Typography>
                                    <OpenInFull sx={{ color: '#33BADD' }} />
                                </Stack>
                            </Card>
                        </Box>
                    ))}
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                    <ProfileBankDetails />
                </CustomTabPanel>
            </Box>
        </AgentInfoStyles>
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
            {value === index && (
                <Box sx={{ p: 3 }}>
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

const AgentInfoStyles = styled(Box)(({ theme }) => ({}))

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
})
