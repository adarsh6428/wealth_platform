import { yupResolver } from '@hookform/resolvers/yup'
import { Close, DescriptionOutlined, OpenInFull } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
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
import { format } from 'date-fns'
import { ChangeEvent, Fragment, useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Document, Page } from 'react-pdf'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAdminDocs, useUpdateAgent } from 'src/AgentManagerModules'
import { Header, PhoneInput, TextInput } from 'src/components'
import { useAgentContext } from 'src/providers'
import { emailRegex, isPDF, phoneRegex, yup } from 'src/utilities'
import { convertTimestamp } from 'src/utilities/helpers/dateStdToReqFormat'
import { stateMasters } from 'src/utilities/masters'
import { AgentProfileBankDetails } from './AgentProfileBankDetails'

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
    const { agentDetails, getAgentDetails } = useAgentContext()

    const { saveAdminDocs } = useAdminDocs()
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

        const id = agentDetails?.userDocs.find(
            (item) => item.shortname === 'APP'
        )?.userDocId

        if (file.size <= 5 * 1024 * 1024) {
            if (
                file.name.toLowerCase().endsWith('.jpg') ||
                file.name.toLowerCase().endsWith('.jpeg') ||
                file.name.toLowerCase().endsWith('.png')
            ) {
                const base64String = await convertFileToBase64(file)
                saveAdminDocs.mutate(
                    {
                        userid: agentDetails?.userId ?? '',
                        artifacts: [
                            {
                                imagefile: base64String.slice(
                                    base64String.indexOf(',') + 1
                                ),
                                userDocId: id ?? 0,
                                type: 'USER_ID_PROOF',
                                subtype: 'APP',
                                label: file.name,
                                isOcrchecked: true,
                                contentyype: file.type,
                            },
                        ],
                    },
                    {
                        onSuccess: () => {
                            toast.success('Profile updated successfully')
                            getAgentDetails.refetch()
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

    interface DocumentNames {
        PAN: string
        ACS: string
        Voter: string
        APP: string
        IGRP: string
        IC: string
        MT: string
        other: string
        [key: string]: string
    }

    const documentName: DocumentNames = {
        PAN: 'PAN Card',
        ACS: 'Aadhaar Card',
        Voter: 'Voter ID Card',
        APP: 'Profile Photo',
        IGRP: 'IRDAI Agent Pre-Licensing Certificate',
        IC: 'IC-38 Certification',
        MT: 'Motor Insurance Agent Exam (MIAE)',
        other: 'Other Certificate',
    }

    const AgentInfoForm = useForm({
        defaultValues: {
            phone: agentDetails?.mobileNumber ?? '',
            email: agentDetails?.emailId ?? '',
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

    const panAadharDetails = [
        { name: 'PAN', value: agentDetails?.panNumber },
        { name: 'Aadhar Number', value: agentDetails?.aadharNo },
        { name: 'PAN Status', value: agentDetails?.panstatus },
        {
            name: 'PAN Issue Date',
            value: agentDetails?.issuedate
                ? format(new Date(agentDetails?.issuedate), 'do MMM, yyyy')
                : '-',
        },
        {
            name: 'Aadhar Link Status',
            value: agentDetails?.aadharlinked ? 'Linked' : '-',
        },
        {
            name: 'Aadhar Match Status',
            value: agentDetails?.aadharmatch ? 'Matched' : '-',
        },
    ]

    const saveChanges = AgentInfoForm.handleSubmit((data) => {
        updateAgentDetail.mutate({
            userId: agentDetails?.userId ?? '',
            loggedUserID: agentDetails?.userId ?? '',
            mobileNumber: AgentInfoForm.getValues('phone'),
            emailId: AgentInfoForm.getValues('email'),
        })
    })

    useEffect(() => {
        AgentInfoForm.setValue('phone', agentDetails?.mobileNumber || '')
        AgentInfoForm.setValue('email', agentDetails?.emailId || '')
    }, [AgentInfoForm, agentDetails])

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
        agentDetails?.userAddresses?.find(
            (address) => address.addressType === 'Permanent'
        ) ?? {}

    if (Object.keys(permanentAddress).length > 0) {
        fullAddress = Object.entries(permanentAddress)
            .filter(([key, value]) => addressFields.includes(key) && value) // Check if key is in addressFields and value is not empty
            .map(([key, value]) =>
                key === 'statename'
                    ? stateMasters.find((item) => item.value === value)?.label
                    : value
            )
            .join(', ')
    } else {
        fullAddress = 'Not Available'
    }

    return (
        <Container sx={{ px: 0 }}>
            <AgentInfoStyles>
                <Header
                    options={{
                        text: {
                            title: `${agentDetails?.firstName} ${agentDetails?.lastName}`,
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
                                    agentDetails?.userDocs.find(
                                        (doc) => doc.shortname === 'APP'
                                    )?.docpath ??
                                    '/assets/icons/addUserIcon.svg'
                                }
                                borderRadius="100%"
                                height={60}
                                width={60}
                                border="2px solid white"
                            />
                            <Button variant="text" component="label">
                                Retake / Re-upload photo
                                <VisuallyHiddenInput
                                    accept="capture=camera,image/*"
                                    id="upload-photo"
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
                                    {agentDetails?.userId}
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
                                        agentDetails?.createdon ??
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
                                <Typography variant="h6">{`${agentDetails?.firstName} ${agentDetails?.lastName}`}</Typography>
                            </Stack>
                            <Stack direction="column">
                                <Typography
                                    variant="body2"
                                    color="common.lightgrey"
                                >
                                    Gender
                                </Typography>
                                <Typography variant="h6">
                                    {agentDetails?.gender}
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
                                        agentDetails?.dob ??
                                            new Date().toString()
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
                            <Typography
                                variant="body2"
                                color="common.lightgrey"
                            >
                                Address
                            </Typography>
                            <Typography variant="h6">{fullAddress}</Typography>
                        </Stack>

                        <FormProvider {...AgentInfoForm}>
                            <Stack>
                                <PhoneInput
                                    label="Phone"
                                    name="phone"
                                    placeholder="Enter Phone"
                                    className="agent-contact-form-input"
                                    numericOnly
                                    maxLength={10}
                                />
                                <TextInput
                                    label="Email"
                                    name="email"
                                    placeholder="Enter Email"
                                    className="agent-contact-form-input"
                                />
                            </Stack>

                            <Box sx={{ pt: 2, pb: 1 }}>
                                <Typography fontSize={24} fontWeight={800}>
                                    PAN & Aadhaar Details
                                </Typography>
                            </Box>

                            <Stack gap={1.5}>
                                {panAadharDetails.map((detail) => (
                                    <Stack key={detail.name} direction="column">
                                        <Typography
                                            variant="body2"
                                            color="common.lightgrey"
                                        >
                                            {detail.name}
                                        </Typography>
                                        <Typography variant="h6">
                                            {detail.value ?? '-'}
                                        </Typography>
                                    </Stack>
                                ))}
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
                        {agentDetails?.userDocs.map((docs) => (
                            <Box key={docs.userDocId} sx={{ mt: 2 }}>
                                <Typography variant="button">
                                    {documentName[docs.shortname]}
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
                                                    color: theme.palette.info
                                                        .light,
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
                            {agentDetails?.userDocs.map(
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
                                                        {
                                                            documentName[
                                                                doc.shortname
                                                            ]
                                                        }
                                                    </Typography>
                                                    <IconButton
                                                        onClick={
                                                            handleShowAgentDoc
                                                        }
                                                        disableRipple
                                                    >
                                                        <Close />
                                                    </IconButton>
                                                </Stack>
                                            </DialogTitle>
                                            <DialogContent>
                                                {isPDF(doc.docName) ? (
                                                    <Document
                                                        file={doc.docpath}
                                                    >
                                                        <Page
                                                            scale={0.7}
                                                            pageNumber={1}
                                                            renderTextLayer={
                                                                false
                                                            }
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
                                                            objectFit:
                                                                'contain',
                                                        }}
                                                    />
                                                )}
                                            </DialogContent>
                                        </Fragment>
                                    )
                            )}
                        </Dialog>
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={2}>
                        <AgentProfileBankDetails />
                    </CustomTabPanel>
                </Box>
            </AgentInfoStyles>
        </Container>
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
