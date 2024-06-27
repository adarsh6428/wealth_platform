import {
    AddPhotoAlternateOutlined,
    BorderColorOutlined,
    CameraOutlined,
    Check,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    Dialog,
    FormControlLabel,
    IconButton,
    Radio,
    RadioGroup,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { SlideUpTransition } from 'src/components'
import { useCustomerContext, useGlobalContext } from 'src/providers'
import { BankDetail } from 'src/utilities'
import { EditEmailId, EditPhoneNo } from './EditPhoneNoDailog'
import { useUpdateCustomerDetails } from './hook/updateCustomerDetail/useUpdateCustomerDetail'

interface IUploadPhotoProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
    handlePostProfilePhoto: (img: File) => Promise<void>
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
            <Container sx={{ px: 0 }}>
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
            </Container>
        </Dialog>
    )
}

export const PersonalInfo = ({
    handlePostProfilePhoto,
    isEdit = true,
}: {
    handlePostProfilePhoto: (img: File) => Promise<void>
    isEdit?: boolean
}) => {
    const { openFilePreview } = useGlobalContext()
    const { customerData, profilePhoto } = useCustomerContext()
    const { handleDeleteBankAccount, handleDefaultBankAcount } =
        useUpdateCustomerDetails()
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
            label: 'Email',
            value: customerData?.emailId,
        },
        {
            label: 'Mobile',
            value: customerData?.mobileNo,
        },
    ]
    const docInfo = [
        {
            label: 'Aadhaar',
            value: customerData?.aadharNumber
                ? `XXXX XXXX ${customerData?.aadharNumber?.slice(-4)}`
                : '-',
        },
        {
            label: 'PAN',
            value: customerData?.panNumber
                ? `XXXXX${customerData?.panNumber?.slice(-5)}`
                : '-',
        },
    ]

    const addressList = (addressType: string) => {
        const fulladdress = customerData?.customerAddresses.find(
            (address) => address.addressType === addressType
        )

        return [
            {
                label: 'Address Line 1',
                value: fulladdress?.addressLine1,
            },
            {
                label: 'Address Line 2',
                value: fulladdress?.addressLine2,
            },
            {
                label: 'Address Line 3',
                value: fulladdress?.addressLine3,
            },
            {
                label: 'City',
                value: fulladdress?.cityName,
            },
            {
                label: 'State',
                value: fulladdress?.stateName,
            },
            {
                label: 'Country',
                value: fulladdress?.countryName,
            },
            {
                label: 'PIN Code',
                value: fulladdress?.pinCode,
            },
        ]
    }
    const [isEditPhoneDialogOpen, setIsEditPhoneDialogOpen] = useState(false)
    const [isEditEmailDialogOpen, setIsEditEmailDialogOpen] = useState(false)
    const theme = useTheme()

    const emailAndMobile: { label: string; value: string | undefined }[] = []
    const otherFields: { label: string; value: string | undefined }[] = []

    personalInfo.forEach((item) => {
        if (item.label === 'Email' || item.label === 'Mobile') {
            emailAndMobile.push(item)
        } else {
            otherFields.push(item)
        }
    })

    const [contactDetails, setContactDetails] = useState('')
    const handleContactDetails = (label: string, value: string | undefined) => {
        if (label === 'Email') {
            setIsEditEmailDialogOpen(true)
        }
        if (label === 'Mobile') {
            setIsEditPhoneDialogOpen(true)
        }
        setContactDetails(value ?? '')
    }

    return (
        <Container sx={{ px: 0 }}>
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
                    {isEdit ? (
                        <Button
                            variant="text"
                            onClick={() => setShowUploadPhotoOptions(true)}
                        >
                            Retake / Re-upload photo
                        </Button>
                    ) : null}
                </Stack>

                <Typography mt={2} variant="h4" fontWeight={800}>
                    Basic Details
                </Typography>

                <Card sx={{ p: 2, borderRadius: '18px' }}>
                    {otherFields?.map(({ label, value }) => (
                        <Stack direction="column" gap={0.8} key={value}>
                            <Typography
                                variant="body1"
                                color="common.lightgrey"
                            >
                                {label}
                            </Typography>
                            <Typography variant="h6">{value}</Typography>
                        </Stack>
                    ))}
                </Card>

                <Typography mt={2} variant="h4" fontWeight={800}>
                    Contact Details
                </Typography>

                <Card sx={{ p: 2, borderRadius: '18px' }}>
                    <Stack spacing={1}>
                        {emailAndMobile?.map(({ label, value }) => (
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                key={label}
                            >
                                <Stack direction="column" gap={0.5}>
                                    <Typography
                                        variant="body1"
                                        color="common.lightgrey"
                                    >
                                        {label}
                                    </Typography>
                                    <Typography variant="h6">
                                        {value}
                                    </Typography>
                                </Stack>
                                <IconButton
                                    onClick={() =>
                                        handleContactDetails(label, value)
                                    }
                                >
                                    <BorderColorOutlined
                                        sx={{ color: theme.palette.info.light }}
                                    />
                                </IconButton>
                            </Stack>
                        ))}
                    </Stack>
                </Card>

                <Typography mt={2} variant="h4" fontWeight={800}>
                    Addresses
                </Typography>

                <Card sx={{ p: 2, borderRadius: '18px' }}>
                    <Stack gap={2}>
                        <Typography variant="h5">Permanent Address</Typography>
                        {addressList('Permanent').map(({ label, value }) => (
                            <Stack direction="column" gap={0.5} key={label}>
                                <Typography
                                    variant="body1"
                                    color="common.lightgrey"
                                >
                                    {label}
                                </Typography>
                                <Typography variant="h6">
                                    {value && value.length > 0 ? value : '-'}
                                </Typography>
                            </Stack>
                        ))}
                    </Stack>
                </Card>
                <Card sx={{ p: 2, borderRadius: '18px' }}>
                    <Stack gap={2}>
                        <Typography variant="h5">
                            Communication Address
                        </Typography>
                        {addressList('Communication').map(
                            ({ label, value }) => (
                                <Stack direction="column" gap={0.5} key={label}>
                                    <Typography
                                        variant="body1"
                                        color="common.lightgrey"
                                    >
                                        {label}
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        sx={{ wordBreak: 'break-all' }}
                                    >
                                        {value && value.length > 0
                                            ? value
                                            : '-'}
                                    </Typography>
                                </Stack>
                            )
                        )}
                    </Stack>
                </Card>
                <Typography mt={2} variant="h4" fontWeight={800}>
                    Document Related Info
                </Typography>
                <Card sx={{ p: 2, borderRadius: '18px' }}>
                    <Stack gap={2}>
                        {docInfo.map(({ label, value }) => (
                            <Stack direction="column" gap={0.8} key={value}>
                                <Typography
                                    variant="body1"
                                    color="common.lightgrey"
                                >
                                    {label}
                                </Typography>
                                <Typography variant="h6">{value}</Typography>
                            </Stack>
                        ))}
                    </Stack>
                </Card>
                <Typography mt={2} variant="h4" fontWeight={800}>
                    Bank Details
                </Typography>

                {customerData?.bankDetails
                    ?.slice()
                    .sort(
                        (a, b) =>
                            a.customerBankdetailsId - b.customerBankdetailsId
                    )
                    .map((bank, index) => (
                        <RadioGroup
                            sx={{ display: 'grid', gap: 2 }}
                            value={bank.isPrimary}
                            key={bank.customerBankdetailsId}
                            onChange={() => {
                                handleDefaultBankAcount(
                                    bank as unknown as BankDetail
                                )
                            }}
                        >
                            <Stack
                                p={2}
                                borderRadius={5}
                                direction="column"
                                gap={0.5}
                                key={bank.customerBankdetailsId}
                                bgcolor="background.paper"
                            >
                                <FormControlLabel
                                    value={index}
                                    label={
                                        bank.isPrimary
                                            ? 'Default'
                                            : 'Make Default'
                                    }
                                    sx={{
                                        backgroundColor: 'primary.dark',
                                        borderRadius: 10,
                                        width: '50%',
                                        mt: 1,
                                        mb: 1,
                                        mr: 0,
                                        ml: 0,
                                    }}
                                    control={
                                        <Radio
                                            checked={bank.isPrimary}
                                            sx={{ py: 0.4 }}
                                        />
                                    }
                                />
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Typography fontSize={18} fontWeight={800}>
                                        {`Bank Account ${index + 1}`}
                                    </Typography>

                                    <IconButton
                                        sx={{ p: 0 }}
                                        onClick={() => {
                                            handleDeleteBankAccount(
                                                bank.customerBankdetailsId.toString()
                                            )
                                        }}
                                        disabled={bank.isPrimary}
                                    >
                                        <Box
                                            component="img"
                                            src="/assets/icons/deleteIcon.svg"
                                            sx={{
                                                opacity: bank.isPrimary
                                                    ? '0.5'
                                                    : '1',
                                            }}
                                        />
                                    </IconButton>
                                </Stack>
                                <Stack
                                    direction="column"
                                    gap={1}
                                    pt={2}
                                    bgcolor="background.paper"
                                >
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        gap={2}
                                    >
                                        <Typography variant="body2">
                                            Name at bank:{' '}
                                            <b>{bank?.accHoldername}</b>
                                        </Typography>
                                        {bank?.isPrimary && (
                                            <Check
                                                sx={{
                                                    backgroundColor:
                                                        'common.lightGreen',
                                                    borderRadius: '100%',
                                                    color: 'background.paper',
                                                }}
                                            />
                                        )}
                                    </Stack>
                                    <Typography variant="body2">
                                        Bank Name: {bank?.bankName}
                                    </Typography>
                                    <Typography variant="body2">
                                        A/C: XXXX XXXX{' '}
                                        {bank?.bankAccountNo.slice(-4)}
                                    </Typography>
                                    <Typography variant="body2">
                                        IFSC: {bank?.ifscCode}
                                    </Typography>
                                </Stack>
                            </Stack>
                        </RadioGroup>
                    ))}
            </Stack>
            <EditPhoneNo
                isEditPhoneDialogOpen={isEditPhoneDialogOpen}
                setIsEditPhoneDialogOpen={setIsEditPhoneDialogOpen}
                contactDetails={contactDetails}
            />
            <EditEmailId
                isEditEmailDialogOpen={isEditEmailDialogOpen}
                setIsEditEmailDialogOpen={setIsEditEmailDialogOpen}
                contactDetails={contactDetails}
            />
        </Container>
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
