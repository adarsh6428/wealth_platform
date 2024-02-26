import { AddPhotoAlternateOutlined, CameraOutlined } from '@mui/icons-material'
import { Box, Button, Dialog, Stack, Typography, styled } from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { SlideUpTransition } from 'src/components'
import { useCustomerContext, useGlobalContext } from 'src/providers'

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

export const PersonalInfo = ({
    handlePostProfilePhoto,
    isEdit = true,
}: {
    handlePostProfilePhoto: (img: File) => Promise<void>
    isEdit?: boolean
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
            value: `XXXX XXXX ${customerData?.aadharNumber?.slice(-4)}`,
        },
        {
            label: 'PAN',
            value: customerData?.panNumber,
        },
    ]

    const bankInfo = [
        {
            label: 'Account Holder Name',
            value: primaryBank?.accHoldername,
        },
        {
            label: 'Bank Account Number',
            value: `XXXX XXXX XXXX ${primaryBank?.bankAccountNo?.slice(-4)}`,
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
                {isEdit ? (
                    <Button
                        variant="text"
                        onClick={() => setShowUploadPhotoOptions(true)}
                    >
                        Retake / Re-upload photo
                    </Button>
                ) : null}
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
