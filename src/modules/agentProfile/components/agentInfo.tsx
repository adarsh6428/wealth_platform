import { yupResolver } from '@hookform/resolvers/yup'
import { Close, DescriptionOutlined, OpenInFull } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Stack,
    Tab,
    Tabs,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { ChangeEvent, Fragment, useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Document, Page } from 'react-pdf'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
    useAdminDocs,
    useAgentDetails,
    useUpdateAgent,
} from 'src/AgentManagerModules'
import { Header, TextInput } from 'src/components'
import { useAgentBoardingContext } from 'src/providers'
import { emailRegex, isPDF, phoneRegex, yup } from 'src/utilities'
import { convertTimestamp } from 'src/utilities/helpers/dateStdToReqFormat'

interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
}

export function AgentInfo() {
    const navigate = useNavigate()
    const [value, setValue] = useState(0)
    const theme = useTheme()
    const [currentActiveDoc, setCurrentActiveDoc] = useState<number>(0)
    const [showAgentDoc, setShowAgentDoc] = useState<boolean>(false)
    const { agentId } = useParams()
    const { agentDetailAPI } = useAgentBoardingContext()
    const { setSearchText } = useAgentDetails()
    const { saveAdminDocs, deleteAdminDocs } = useAdminDocs()
    const { updateAgentDetail } = useUpdateAgent()
    const convertFileToBase64 = (file: File): Promise<string> =>
        new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onloadend = () => resolve(reader.result as string)
            reader.onerror = (error) => reject(error)
            reader.readAsDataURL(file)
        })

    const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { files } = e.target
        if (files && files.length > 0) {
            handleFileDrop(files)
        }
    }

    const handleFileDrop = async (files: FileList) => {
        const file = files[0]

        if (file.size <= 5 * 1024 * 1024) {
            if (
                file.type === 'application/pdf' ||
                file.name.toLowerCase().endsWith('.jpg') ||
                file.name.toLowerCase().endsWith('.jpeg') ||
                file.name.toLowerCase().endsWith('.png') ||
                file.name.toLowerCase().endsWith('.pdf')
            ) {
                const base64String = await convertFileToBase64(file)
                deleteAdminDocs.mutate(
                    {
                        docId:
                            agentDetailAPI?.userDocs.find(
                                (doc) => doc.shortname === 'APP'
                            )?.userDocId ?? 0,
                    },
                    {
                        onSuccess: () => {
                            saveAdminDocs.mutate({
                                userid: agentDetailAPI?.userId ?? '',
                                artifacts: [
                                    {
                                        imagefile: base64String.slice(
                                            base64String.indexOf(',') + 1
                                        ),
                                        type: 'USER_ID_PROOF',
                                        subtype: 'APP',
                                        label: file.name,
                                        isOcrchecked: true,
                                        contentyype: file.type,
                                    },
                                ],
                            })
                        },
                    }
                )
            } else {
                toast.error('Invalid File Type')
            }
        } else {
            toast.error('Maximum Image size is 5MB')
        }
    }

    useEffect(() => {
        setSearchText(agentId ?? '')
    }, [agentId, setSearchText])

    const handleCurrentActiveDoc = (docId: number) => {
        setCurrentActiveDoc(docId)
        handleShowAgentDoc()
    }

    const handleShowAgentDoc = () => {
        setShowAgentDoc(!showAgentDoc)
    }

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue)
    }

    const AgentInfoForm = useForm({
        defaultValues: {
            phone: agentDetailAPI?.mobileNumber ?? '',
            email: agentDetailAPI?.emailId ?? '',
        },

        resolver: yupResolver(
            yup.object({
                phone: yup
                    .string()
                    .required()
                    .matches(phoneRegex, 'Please Enter Valid Phone No'),
                email: yup
                    .string()
                    .required()
                    .matches(emailRegex, 'Please Enter Valid Email'),
            })
        ),
    })

    const saveChanges = AgentInfoForm.handleSubmit((data) => {
        updateAgentDetail.mutate({
            userId: agentDetailAPI?.userId ?? '',
            loggedUserID: agentDetailAPI?.userId ?? '',
            mobileNumber: AgentInfoForm.getValues('phone'),
            emailId: AgentInfoForm.getValues('email'),
        })
    })

    useEffect(() => {
        AgentInfoForm.setValue('phone', agentDetailAPI?.mobileNumber || '')
        AgentInfoForm.setValue('email', agentDetailAPI?.emailId || '')
    }, [AgentInfoForm, agentDetailAPI])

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
            .filter(
                ([key]) =>
                    addressFields?.includes(key) &&
                    !addressFields[key as keyof typeof addressFields]
            )
            ?.map(([key, value]) => value)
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
                            src={
                                agentDetailAPI?.userDocs.find(
                                    (doc) => doc.shortname === 'APP'
                                )?.docpath ?? ''
                            }
                            borderRadius="100%"
                            height={60}
                            width={60}
                            border="2px solid white"
                        />
                        <Button variant="text" component="label">
                            Retake / Re-upload photo
                            <VisuallyHiddenInput
                                accept="image/*"
                                id="upload-photo"
                                capture="user"
                                type="file"
                                onChange={(e) => handleFileInputChange(e)}
                            />
                        </Button>
                    </Stack>

                    <Stack gap={1.5}>
                        <Stack direction="column">
                            <Typography
                                variant="body1"
                                color="common.lightgrey"
                            >
                                Agent ID
                            </Typography>
                            <Typography variant="h6">
                                {agentDetailAPI?.userId}
                            </Typography>
                        </Stack>

                        <Stack direction="column">
                            <Typography
                                variant="body1"
                                color="common.lightgrey"
                            >
                                Date of Joining
                            </Typography>
                            <Typography variant="h6">
                                {convertTimestamp(
                                    agentDetailAPI?.createdon ??
                                        new Date().toString()
                                )}
                            </Typography>
                        </Stack>
                    </Stack>

                    <Box sx={{ pt: 2, pb: 1 }}>
                        <Typography fontSize={24} fontWeight={800}>
                            Personal Details
                        </Typography>
                    </Box>

                    <Stack gap={1.5}>
                        <Stack direction="column">
                            <Typography
                                variant="body2"
                                color="common.lightgrey"
                            >
                                Name
                            </Typography>
                            <Typography variant="h6">{`${agentDetailAPI?.firstName} ${agentDetailAPI?.lastName}`}</Typography>
                        </Stack>
                        <Stack direction="column">
                            <Typography
                                variant="body2"
                                color="common.lightgrey"
                            >
                                Gender
                            </Typography>
                            <Typography variant="h6">
                                {agentDetailAPI?.gender}
                            </Typography>
                        </Stack>
                        <Stack direction="column">
                            <Typography
                                variant="body2"
                                color="common.lightgrey"
                            >
                                DOB
                            </Typography>
                            <Typography variant="h6">
                                {convertTimestamp(
                                    agentDetailAPI?.dob ?? new Date().toString()
                                )}
                            </Typography>
                        </Stack>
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

                        <Box sx={{ pt: 2, pb: 1 }}>
                            <Typography fontSize={24} fontWeight={800}>
                                PAN & Aadhaar Details
                            </Typography>
                        </Box>

                        <Stack gap={1.5}>
                            <Stack direction="column">
                                <Typography
                                    variant="body2"
                                    color="common.lightgrey"
                                >
                                    PAN
                                </Typography>
                                <Typography variant="h6">
                                    {agentDetailAPI?.panNumber ?? '-'}
                                </Typography>
                            </Stack>

                            <Stack direction="column">
                                <Typography
                                    variant="body2"
                                    color="common.lightgrey"
                                >
                                    Aadhar Number
                                </Typography>
                                <Typography variant="h6">
                                    {agentDetailAPI?.aadharNo ?? '-'}
                                </Typography>
                            </Stack>

                            <Stack direction="column">
                                <Typography
                                    variant="body2"
                                    color="common.lightgrey"
                                >
                                    PAN Status
                                </Typography>
                                <Typography variant="h6">-</Typography>
                            </Stack>

                            <Stack direction="column">
                                <Typography
                                    variant="body2"
                                    color="common.lightgrey"
                                >
                                    PAN Issue Date
                                </Typography>
                                <Typography variant="h6">-</Typography>
                            </Stack>

                            <Stack direction="column">
                                <Typography
                                    variant="body2"
                                    color="common.lightgrey"
                                >
                                    Aadhar Link Status
                                </Typography>
                                <Typography variant="h6">-</Typography>
                            </Stack>

                            <Stack direction="column">
                                <Typography
                                    variant="body2"
                                    color="common.lightgrey"
                                >
                                    Aadhar Match Status
                                </Typography>
                                <Typography variant="h6">-</Typography>
                            </Stack>
                        </Stack>

                        <Box sx={{ mt: 2 }}>
                            <Button
                                fullWidth
                                type="submit"
                                onClick={saveChanges}
                            >
                                SAVE CHANGES
                            </Button>
                        </Box>
                    </FormProvider>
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
                                    <IconButton
                                        onClick={() =>
                                            handleCurrentActiveDoc(
                                                docs.userDocId
                                            )
                                        }
                                    >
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

                    <Dialog
                        fullScreen
                        open={showAgentDoc}
                        onClose={handleShowAgentDoc}
                        PaperProps={{
                            style: {
                                width: '100%',
                                background: theme.palette.common.black,
                                textAlign: 'center',
                            },
                        }}
                    >
                        {agentDetailAPI?.userDocs.map(
                            (doc) =>
                                doc.userDocId === currentActiveDoc && (
                                    <Fragment key={doc.userDocId}>
                                        <DialogTitle>
                                            <Stack
                                                flexDirection="row"
                                                alignItems="center"
                                                justifyContent="space-between"
                                                gap={2}
                                            >
                                                <Typography variant="body2">
                                                    {doc.shortname}
                                                </Typography>
                                                <IconButton
                                                    onClick={handleShowAgentDoc}
                                                    disableRipple
                                                >
                                                    <Close />
                                                </IconButton>
                                            </Stack>
                                        </DialogTitle>
                                        <DialogContent>
                                            {isPDF(doc.docName) ? (
                                                <Document file={doc.docpath}>
                                                    <Page
                                                        scale={0.7}
                                                        pageNumber={1}
                                                        renderTextLayer={false}
                                                        renderAnnotationLayer={
                                                            false
                                                        }
                                                    />
                                                </Document>
                                            ) : (
                                                <img
                                                    src={doc.docpath}
                                                    alt="Uploaded"
                                                    style={{
                                                        maxWidth: '100%',
                                                        maxHeight: '350px',
                                                        objectFit: 'contain',
                                                    }}
                                                />
                                            )}
                                        </DialogContent>
                                    </Fragment>
                                )
                        )}
                    </Dialog>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2} />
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
