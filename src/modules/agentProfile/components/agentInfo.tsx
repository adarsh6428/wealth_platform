import { yupResolver } from '@hookform/resolvers/yup'
import { DescriptionOutlined, OpenInFull } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    IconButton,
    Stack,
    Tab,
    Tabs,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { useAgentDetails } from 'src/AgentManagerModules'
import { Header, TextInput } from 'src/components'
import { useAgentBoardingContext } from 'src/providers'
import { yup } from 'src/utilities'
import { convertTimestamp } from 'src/utilities/helpers/dateStdToReqFormat'
import { stateMasters } from 'src/utilities/masters'

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
}

export function AgentInfo() {
    const navigate = useNavigate()
    const [value, setValue] = useState(0)
    const theme = useTheme()

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue)
    }

    const AgentInfoForm = useForm({
        defaultValues: {
            phone: '',
            email: '',
        },
        resolver: yupResolver(
            yup.object({
                phone: yup.string(),
                email: yup.string(),
            })
        ),
    })

    const { agentId } = useParams()
    const { agentDetailAPI } = useAgentBoardingContext()
    const { setSearchText } = useAgentDetails()

    useEffect(() => {
        setSearchText(agentId ?? '')
    })

    let fullAddress = ''
    const addressFields = [
        'addressline1',
        'addressline2',
        'addressline3',
        'addressline4',
        'addressline5',
        'cityname',
        'statename',
        'pincode',
    ]

    const permanentAddress =
        agentDetailAPI?.userAddresses?.find(
            (address) => address.addressType === 'Permanent'
        ) ?? {}
    if (permanentAddress) {
        fullAddress = Object.entries(permanentAddress)
            .filter(([key]) => addressFields?.includes(key))
            ?.map(([key, value]) =>
                key === 'stateName'
                    ? stateMasters.find((item) => item.value === value)?.label
                    : value
            )
            ?.join(', ')
    }

    return (
        <AgentInfoStyles>
            <Header
                options={{
                    text: {
                        title: `${agentDetailAPI?.firstName} ${agentDetailAPI?.lastName}`,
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
                        className="tab-list-container"
                    >
                        <Tab label="Info" className="tab-btn" />
                        <Tab label="Documents" className="tab-btn" />
                        <Tab label="Bank A/Cs" className="tab-btn" />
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

                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body1" color="common.lightgrey">
                            Agent ID
                        </Typography>
                        <Typography variant="h6">
                            {agentDetailAPI?.userId}
                        </Typography>
                    </Stack>

                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body1" color="common.lightgrey">
                            Date of Joining
                        </Typography>
                        <Typography variant="h6">
                            {convertTimestamp(
                                agentDetailAPI?.createdon ??
                                    new Date().toString()
                            )}
                        </Typography>
                    </Stack>

                    <Box sx={{ pt: 2, pb: 1 }}>
                        <Typography fontSize={24} fontWeight={800}>
                            Personal Details
                        </Typography>
                    </Box>

                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body2" color="common.lightgrey">
                            Name
                        </Typography>
                        <Typography variant="h6">{`${agentDetailAPI?.firstName} ${agentDetailAPI?.lastName}`}</Typography>
                    </Stack>
                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body2" color="common.lightgrey">
                            Gender
                        </Typography>
                        <Typography variant="h6">
                            {agentDetailAPI?.gender}
                        </Typography>
                    </Stack>
                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body2" color="common.lightgrey">
                            DOB
                        </Typography>
                        <Typography variant="h6">
                            {convertTimestamp(
                                agentDetailAPI?.dob ?? new Date().toString()
                            )}
                        </Typography>
                    </Stack>

                    <Box sx={{ pt: 2, pb: 1 }}>
                        <Typography fontSize={24} fontWeight={800}>
                            Contact Details
                        </Typography>
                    </Box>
                    <Stack direction="column" sx={{ pt: 2 }}>
                        <Typography variant="body2" color="common.lightgrey">
                            Address
                        </Typography>
                        <Typography variant="h6">{fullAddress}</Typography>
                    </Stack>

                    <FormProvider {...AgentInfoForm}>
                        <TextInput
                            label="Phone"
                            name="phone"
                            placeholder="Enter Phone"
                            className="agent-contact-form-input"
                        />
                        <TextInput
                            label="Email"
                            name="email"
                            placeholder="Enter Email"
                            className="agent-contact-form-input"
                        />
                    </FormProvider>

                    <Box sx={{ pt: 2, pb: 1 }}>
                        <Typography fontSize={24} fontWeight={800}>
                            PAN & Aadhaar Details
                        </Typography>
                    </Box>

                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body2" color="common.lightgrey">
                            PAN
                        </Typography>
                        <Typography variant="h6">
                            {agentDetailAPI?.panNumber ?? '-'}
                        </Typography>
                    </Stack>

                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body2" color="common.lightgrey">
                            Aadhar Number
                        </Typography>
                        <Typography variant="h6">
                            {agentDetailAPI?.aadharNo ?? '-'}
                        </Typography>
                    </Stack>

                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body2" color="common.lightgrey">
                            PAN Status
                        </Typography>
                        <Typography variant="h6">-</Typography>
                    </Stack>

                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body2" color="common.lightgrey">
                            PAN Issue Date
                        </Typography>
                        <Typography variant="h6">-</Typography>
                    </Stack>

                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body2" color="common.lightgrey">
                            Aadhar Link Status
                        </Typography>
                        <Typography variant="h6">-</Typography>
                    </Stack>

                    <Stack direction="column" className="padding-top-bottom">
                        <Typography variant="body2" color="common.lightgrey">
                            Aadhar Match Status
                        </Typography>
                        <Typography variant="h6">-</Typography>
                    </Stack>

                    <Box sx={{ mt: 2 }}>
                        <Button fullWidth>SAVE CHANGES</Button>
                    </Box>
                </CustomTabPanel>

                <CustomTabPanel value={value} index={1}>
                    {agentDetailAPI?.userDocs.map((docs) => (
                        <Box key={docs.userDocId} sx={{ mt: 2 }}>
                            <Typography variant="button">
                                {docs.shortname}
                            </Typography>
                            <Card sx={{ p: 1.5, borderRadius: '18px' }}>
                                <IconButton
                                    sx={{
                                        borderRadius: '60px',
                                        background: theme.palette.info.main,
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
                                    <Typography variant="body2">
                                        {docs.label}
                                    </Typography>
                                    <IconButton>
                                        <OpenInFull
                                            sx={{
                                                color: theme.palette.info.light,
                                            }}
                                        />
                                    </IconButton>
                                </Stack>
                            </Card>
                        </Box>
                    ))}

                    {/* {document.map((item) => (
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
                                        background: theme.palette.info.main,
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
                                    <OpenInFull
                                        sx={{ color: theme.palette.info.light }}
                                    />
                                </Stack>
                            </Card>
                        </Box>
                    ))} */}
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                    Test
                </CustomTabPanel>
            </Box>
        </AgentInfoStyles>
    )
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props

    return (
        <div role="tabpanel" hidden={value !== index} {...other}>
            {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
        </div>
    )
}

const AgentInfoStyles = styled(Box)(({ theme }) => ({
    '.agent-contact-form-input': {
        background: theme.palette.background.paper,
    },
    '.padding-top-bottom': {
        paddingTop: theme.spacing(0.5),
        paddingBottom: theme.spacing(0.5),
    },
    '.tab-list-container': {
        background: theme.palette.primary.dark,
        color: theme.palette.common.white,
        '& .tab-btn': {
            padding: `${theme.spacing(2)} ${theme.spacing(2.5)}`,
            color: theme.palette.common.white,
            fontSize: '16px',
            fontWeight: 400,
            flex: 1,
            textTransform: 'initial',
            '&.Mui-selected': {
                fontWeight: 700,
            },
        },
    },
    '.tab-list-container .MuiTabs-indicator': {
        backgroundColor: theme.palette.info.light,
    },
}))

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
