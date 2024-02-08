import { AddPhotoAlternateOutlined, CameraOutlined } from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Button,
    Dialog,
    Stack,
    Tab,
    Typography,
    styled,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header, SlideUpTransition } from 'src/components'
import { useCustomerContext, useGlobalContext } from 'src/providers'
import { ClientDocs, ClientFamilyDetails } from '.'
import { useClientDocsPreview, useClientFamily } from '..'

interface IUploadPhotoProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
    handlePostProfilePhoto: (img: File) => Promise<void>
}
const PersonalInfo = ({
    handlePostProfilePhoto,
}: {
    handlePostProfilePhoto: (img: File) => Promise<void>
}) => {
    const { openFilePreview } = useGlobalContext()
    const { customerData, bankAddress, fullAddress, profilePhoto } =
        useCustomerContext()
    const [showUploadPhotoOptions, setShowUploadPhotoOptions] = useState(false)
    const getGender = () => {
        switch (customerData?.gender?.toLowerCase()) {
            case 'm':
                return 'Male'
            case 'f':
                return 'Female'
            case 'o':
                return 'Others'
            default:
                return 'Other'
        }
    }

    const primaryBank = customerData?.bankDetails?.find(
        (bank) => bank.isPrimary
    )
    const personalInfo = [
        {
            label: 'Full Name',
            value: customerData?.fullName,
        },
        {
            label: 'Date of Birth',
            value: format(
                new Date(customerData?.dob ?? new Date()),
                'dd/MM/yyyy'
            ),
        },
        {
            label: 'Gender',
            value: getGender(),
        },
        {
            label: 'Address',
            value: fullAddress,
        },
    ]
    const docInfo = [
        {
            label: 'Aadhaar',
            value: `XXXX XXXX ${customerData?.aadharNumber.slice(-4)}`,
        },
        {
            label: 'PAN',
            value: ` XXXXXX ${customerData?.panNumber.slice(-4)}`,
        },
    ]

    const bankInfo = [
        {
            label: 'Account Holder Name',
            value: primaryBank?.accHoldername,
        },
        {
            label: 'Bank Account Number',
            value: `XXXX XXXX XXXX ${primaryBank?.bankAccountNo.slice(-4)}`,
        },
        {
            label: 'Bank Name',
            value: primaryBank?.bankName,
        },
        {
            label: 'IFSC',
            value: primaryBank?.ifscCode,
        },
        {
            label: 'Branch',
            value: bankAddress,
        },
    ]
    return (
        <Stack direction="column" gap={2}>
            <Typography variant="h4" fontWeight={800}>
                Identity and Address
            </Typography>
            <Stack direction="row" gap={2} alignItems="center">
                <UploadProfilePhoto
                    handlePostProfilePhoto={handlePostProfilePhoto}
                    open={showUploadPhotoOptions}
                    setOpen={setShowUploadPhotoOptions}
                />
                <Box
                    component="img"
                    src={profilePhoto}
                    borderRadius="100%"
                    height={60}
                    width={60}
                    border="2px solid white"
                    onClick={() =>
                        openFilePreview({
                            files: [
                                {
                                    id: 'userDocId',
                                    path: profilePhoto,
                                },
                            ],
                        })
                    }
                />
                <Button
                    variant="text"
                    onClick={() => setShowUploadPhotoOptions(true)}
                >
                    Retake / Re-upload photo
                </Button>
            </Stack>
            {personalInfo.map(({ label, value }) => (
                <Stack direction="column" gap={0.8} key={value}>
                    <Typography variant="body1" color="common.lightgrey">
                        {label}
                    </Typography>
                    <Typography variant="h6">{value}</Typography>
                </Stack>
            ))}
            <Typography mt={2} variant="h4" fontWeight={800}>
                Document Related Info
            </Typography>
            {docInfo.map(({ label, value }) => (
                <Stack direction="column" gap={0.8} key={value}>
                    <Typography variant="body1" color="common.lightgrey">
                        {label}
                    </Typography>
                    <Typography variant="h6">{value}</Typography>
                </Stack>
            ))}
            <Typography mt={2} variant="h4" fontWeight={800}>
                Bank Details
            </Typography>
            {bankInfo.map(({ label, value }) => (
                <Stack direction="column" gap={0.8} key={value}>
                    <Typography variant="body1" color="common.lightgrey">
                        {label}
                    </Typography>
                    <Typography variant="h6">{value}</Typography>
                </Stack>
            ))}
        </Stack>
    )
}

const UploadProfilePhoto = ({
    handlePostProfilePhoto,
    open,
    setOpen,
}: IUploadPhotoProps) => {
    const handleClose = () => setOpen(false)
    return (
        <Dialog
            open={open}
            onClose={handleClose}
            TransitionComponent={SlideUpTransition}
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    height: 200,
                },
            }}
        >
            <Stack
                direction="column"
                gap={2}
                p={2}
                justifyContent="center"
                width="100%"
                alignItems="center"
            >
                <Typography variant="h6">Upload Profile Photo</Typography>
                <Stack direction="row" gap={2}>
                    <Stack direction="column" gap={1} textAlign="center">
                        <Button
                            variant="text"
                            component="label"
                            fullWidth
                            sx={{
                                border: '2px solid',
                                borderRadius: '100%',
                                height: 65,
                                width: 50,
                                alignSelf: 'center',
                            }}
                        >
                            <VisuallyHiddenInput
                                accept="image/*"
                                id="upload-photo"
                                type="file"
                                onChange={(e) => {
                                    if (e.target.files) {
                                        handlePostProfilePhoto(
                                            e.target.files[0]
                                        ).then(() => handleClose())
                                    }
                                }}
                            />
                            <AddPhotoAlternateOutlined />
                        </Button>
                        <Typography variant="body2">
                            Upload from gallery
                        </Typography>
                    </Stack>
                    <Stack direction="column" gap={1} textAlign="center">
                        <Button
                            variant="text"
                            component="label"
                            fullWidth
                            sx={{
                                border: '2px solid',
                                borderRadius: '100%',
                                height: 65,
                                width: 50,
                                alignSelf: 'center',
                            }}
                        >
                            <VisuallyHiddenInput
                                accept="image/*"
                                id="uploadPhotoFromCamera"
                                type="file"
                                capture="user"
                                onChange={(e) => {
                                    if (e.target.files) {
                                        handlePostProfilePhoto(
                                            e.target.files[0]
                                        ).then(() => handleClose())
                                    }
                                }}
                            />
                            <CameraOutlined />
                        </Button>
                        <Typography variant="body2">
                            Capture from Camera
                        </Typography>
                    </Stack>
                </Stack>
            </Stack>
        </Dialog>
    )
}

export const ClientDetails = () => {
    const { customerData } = useCustomerContext()
    const [tabValue, setTabValue] = useState('PI')
    const navigate = useNavigate()
    const handleTabChange = (event: React.SyntheticEvent, newValue: string) =>
        setTabValue(newValue)
    const { handleDeleteDocs, uniqueDocs, handlePostProfilePhoto } =
        useClientDocsPreview()
    const { familyDetails } = useClientFamily()

    return (
        <Stack>
            <Header
                options={{
                    text: {
                        title: customerData?.fullName ?? 'Hi User',
                        subtitle: customerData?.customerId,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <TabContext value={tabValue}>
                <Box>
                    <TabList
                        onChange={handleTabChange}
                        textColor="secondary"
                        TabIndicatorProps={{
                            sx: {
                                color: 'common.white',
                                borderColor: 'common.white',
                                height: 5,
                            },
                        }}
                        sx={{
                            '.MuiTabs-flexContainer': {
                                gap: 2,
                                pt: 1,
                                pb: 1,
                                backgroundColor: 'primary.dark',
                            },
                            ' .MuiTab-root': {
                                textTransform: 'inherit',
                                color: 'common.white',
                                flex: 1,
                                fontSize: 16,
                                p: 1,
                            },
                        }}
                    >
                        <Tab
                            sx={{
                                fontWeight: tabValue === 'PI' ? 700 : 400,
                            }}
                            label="Personal Info"
                            value="PI"
                        />
                        <Tab
                            sx={{
                                fontWeight: tabValue === 'docs' ? 700 : 400,
                            }}
                            label="Documents"
                            value="docs"
                        />
                        <Tab
                            sx={{
                                fontWeight: tabValue === 'family' ? 700 : 400,
                            }}
                            label="Family"
                            value="family"
                        />
                    </TabList>
                </Box>
                <TabPanel value="PI">
                    <PersonalInfo
                        handlePostProfilePhoto={handlePostProfilePhoto}
                    />
                </TabPanel>
                <TabPanel value="docs">
                    <ClientDocs
                        handleDeleteDocs={handleDeleteDocs}
                        uniqueDocs={uniqueDocs ?? []}
                    />
                </TabPanel>
                <TabPanel value="family">
                    <ClientFamilyDetails familyDetails={familyDetails} />
                </TabPanel>
            </TabContext>
        </Stack>
    )
}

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
