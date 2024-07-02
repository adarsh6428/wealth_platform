import { yupResolver } from '@hookform/resolvers/yup'
import { CheckCircle, Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    Dialog,
    DialogTitle,
    Divider,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { SetStateAction, useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { Nullable, indianPhoneNumberRegex, yup } from 'src/utilities'
import { ButtonContainer, Header, PhoneInput, TextInput } from '..'
import { useUpdateCustomerDetails } from './hook/updateCustomerDetail/useUpdateCustomerDetail'

export interface IEPayloadType {
    userId: string
    email: string
}

export interface IMPayloadType {
    userId: string
    mobileNumber: string
}

export interface IVarifyPayload {
    messageId: string
    otp: string
}

interface IUserDetails {
    refId: string
    mobileNumber: string
    emailid: string
    userid: string
    expiryTimer: string
}
export const EditPhoneNo = ({
    isEditPhoneDialogOpen,
    setIsEditPhoneDialogOpen,
    contactDetails,
}: {
    isEditPhoneDialogOpen: boolean
    setIsEditPhoneDialogOpen: React.Dispatch<SetStateAction<boolean>>
    contactDetails: string
}) => {
    const { isMobile } = useViewPort()
    const [otp, setOtp] = useState('')
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [isOtpSent, setIsOtpSent] = useState(false)
    const { mobileNumberChange, emailOrMobileVarifyOtp } =
        useUpdateCustomerDetails()
    const [emailMobileChangeRes, setEmailMobileChangeRes] =
        useState<Nullable<IUserDetails>>()
    const theme = useTheme()
    const { customerData } = useCustomerContext()
    const [isEditSuccessDialogOpen, setIsEditSuccessDialogOpen] =
        useState(false)

    const editPhoneForm = useForm({
        defaultValues: {
            mobileNumber: '',
        },
        resolver: yupResolver(
            yup.object({
                mobileNumber: yup
                    .string()
                    .required('Phone number is required')
                    .matches(
                        indianPhoneNumberRegex,
                        'Phone number is not valid'
                    ),
            })
        ),
    })

    const handleOtp = editPhoneForm.handleSubmit((data) => {
        setOtp('')
        const payload: IMPayloadType = {
            ...data,
            userId: `${customerData?.assignedTo}`,
        }
        mobileNumberChange.mutate(payload, {
            onSuccess: (res) => {
                setEmailMobileChangeRes(res.data.response)
                setIsOtpSent(true)
                setTimeRemaining(60)
            },
        })
    })

    useEffect(() => {
        let timer: string | number | NodeJS.Timeout | undefined
        if (isOtpSent && timeRemaining > 0) {
            timer = setTimeout(() => {
                setTimeRemaining(timeRemaining - 1)
            }, 1000)
        }
        return () => clearTimeout(timer)
    }, [isOtpSent, timeRemaining])

    const handleVarifyOtp = () => {
        const payload: IVarifyPayload = {
            messageId: emailMobileChangeRes?.refId ?? '',
            otp,
        }
        emailOrMobileVarifyOtp.mutate(payload, {
            onSuccess: () => {
                setIsEditSuccessDialogOpen(true)
                setIsEditPhoneDialogOpen(false)
            },
        })
    }

    return (
        <>
            <Dialog
                open={isEditPhoneDialogOpen}
                onClose={() => setIsEditPhoneDialogOpen(false)}
                fullWidth
                maxWidth="md"
                fullScreen={isMobile}
                PaperProps={{
                    sx: {
                        backgroundColor: 'common.black',
                    },
                }}
            >
                <Header
                    options={{
                        text: {
                            title: 'Change Phone Number',
                            subtitle: customerData?.fullName ?? '',
                        },
                        iconAction: {
                            primary: () => setIsEditPhoneDialogOpen(false),
                        },
                    }}
                />

                <EditPhoneNoStyles>
                    <Container>
                        <Box py={3}>
                            <Typography
                                variant="body1"
                                color="common.lightgrey"
                            >
                                Current Phone Number
                            </Typography>
                            <Typography variant="h6">
                                {contactDetails}
                            </Typography>
                        </Box>
                        <Divider />
                        <FormProvider {...editPhoneForm}>
                            <Box py={3}>
                                <PhoneInput
                                    label="New Phone Number"
                                    name="mobileNumber"
                                    placeholder="Enter phone number"
                                    variant="dark"
                                    numericOnly
                                    maxLength={10}
                                />
                            </Box>

                            <Button
                                sx={{
                                    background: 'none',
                                    border: `1px solid ${theme.palette.info.light}`,
                                    color: theme.palette.info.light,
                                }}
                                fullWidth
                                onClick={handleOtp}
                            >
                                CONFIRM WITH OTP
                            </Button>
                            {emailMobileChangeRes && (
                                <Card
                                    sx={{
                                        px: 2,
                                        py: 2.5,
                                        mt: 3,
                                        borderRadius: '18px',
                                    }}
                                >
                                    <Stack
                                        className="login-form-container"
                                        spacing={2}
                                    >
                                        <Typography variant="body1">
                                            OTP sent to the above phone (Just
                                            now)
                                        </Typography>
                                        <MuiOtpInput
                                            TextFieldsProps={{
                                                type: 'number',
                                                className: 'input-otp',
                                            }}
                                            length={6}
                                            value={otp}
                                            onChange={setOtp}
                                            gap={1}
                                        />
                                        {isOtpSent && !!timeRemaining && (
                                            <Typography
                                                variant="body2"
                                                align="center"
                                            >
                                                {`Resend available in ${timeRemaining} seconds`}
                                            </Typography>
                                        )}
                                        {isOtpSent && timeRemaining === 0 && (
                                            <Button
                                                variant="text"
                                                color="info"
                                                type="button"
                                                onClick={() => {
                                                    setTimeRemaining(60)
                                                    handleOtp()
                                                }}
                                            >
                                                Resend OTP
                                            </Button>
                                        )}
                                    </Stack>
                                </Card>
                            )}
                        </FormProvider>
                        <ButtonContainer
                            sx={{
                                position: 'fixed',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                backgroundColor: 'primary.dark',
                            }}
                        >
                            <Button
                                variant="contained"
                                fullWidth
                                onClick={handleVarifyOtp}
                                disabled={!emailMobileChangeRes}
                            >
                                CHANGE PHONE NUMBER
                            </Button>
                        </ButtonContainer>
                    </Container>
                </EditPhoneNoStyles>
            </Dialog>
            <EditSuccess
                isEditSuccessDialogOpen={isEditSuccessDialogOpen}
                setIsEditSuccessDialogOpen={setIsEditSuccessDialogOpen}
                updatedEmailOrNumber="mobile"
            />
        </>
    )
}

export const EditEmailId = ({
    isEditEmailDialogOpen,
    setIsEditEmailDialogOpen,
    contactDetails,
}: {
    isEditEmailDialogOpen: boolean
    setIsEditEmailDialogOpen: React.Dispatch<SetStateAction<boolean>>
    contactDetails: string
}) => {
    const { isMobile } = useViewPort()
    const [otp, setOtp] = useState('')
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const [isEditSuccessDialogOpen, setIsEditSuccessDialogOpen] =
        useState(false)
    const theme = useTheme()
    const { customerData } = useCustomerContext()
    const [emailMobileChangeRes, setEmailMobileChangeRes] =
        useState<Nullable<IUserDetails>>()

    const { emailChange, emailOrMobileVarifyOtp } = useUpdateCustomerDetails()

    const editEmailForm = useForm({
        defaultValues: {
            email: '',
        },
        resolver: yupResolver(
            yup.object({
                email: yup.string().required('Phone number is required'),
            })
        ),
    })

    const handleOtp = editEmailForm.handleSubmit((data) => {
        setOtp('')
        const payload: IEPayloadType = {
            ...data,
            userId: `${customerData?.assignedTo}`,
        }

        emailChange.mutate(payload, {
            onSuccess: (res) => {
                setEmailMobileChangeRes(res.data.response)
                setIsOtpSent(true)
                setTimeRemaining(60)
            },
        })
    })

    useEffect(() => {
        let timer: string | number | NodeJS.Timeout | undefined
        if (isOtpSent && timeRemaining > 0) {
            timer = setTimeout(() => {
                setTimeRemaining(timeRemaining - 1)
            }, 1000)
        }
        return () => clearTimeout(timer)
    }, [isOtpSent, timeRemaining])

    const handleVarifyOtp = () => {
        const payload: IVarifyPayload = {
            messageId: emailMobileChangeRes?.refId ?? '',
            otp,
        }
        emailOrMobileVarifyOtp.mutate(payload, {
            onSuccess: () => {
                setIsEditSuccessDialogOpen(true)
                setIsEditEmailDialogOpen(false)
            },
        })
    }

    return (
        <>
            <Dialog
                open={isEditEmailDialogOpen}
                onClose={() => setIsEditEmailDialogOpen(false)}
                fullWidth
                maxWidth="md"
                fullScreen={isMobile}
                PaperProps={{
                    sx: {
                        backgroundColor: 'common.black',
                    },
                }}
            >
                <Header
                    options={{
                        text: {
                            title: 'Change Email Address',
                            subtitle: customerData?.fullName ?? '',
                        },
                        // icon: {
                        //     secondary: <MoreVert />,
                        // },
                        iconAction: {
                            primary: () => setIsEditEmailDialogOpen(false),
                        },
                    }}
                />

                <Container>
                    <Box py={3}>
                        <Typography variant="body1" color="common.lightgrey">
                            Current Email Address
                        </Typography>
                        <Typography variant="h6">{contactDetails}</Typography>
                    </Box>
                    <Divider />
                    <FormProvider {...editEmailForm}>
                        <Box py={3} width="100%">
                            <TextInput
                                name="email"
                                label="New Email"
                                placeholder="Enter Email"
                                className="input-dark-bg"
                                maxLength={50}
                            />
                        </Box>

                        <Button
                            type="submit"
                            // variant="contained"
                            // color="primary"
                            sx={{
                                background: 'none',
                                border: `1px solid ${theme.palette.info.light}`,
                                color: theme.palette.info.light,
                            }}
                            fullWidth
                            onClick={handleOtp}
                        >
                            CONFIRM WITH OTP
                        </Button>
                        {emailMobileChangeRes && (
                            <Card
                                sx={{
                                    px: 2,
                                    py: 2.5,
                                    mt: 3,
                                    borderRadius: '18px',
                                }}
                            >
                                <Stack
                                    className="login-form-container"
                                    spacing={2}
                                >
                                    <Typography variant="body1">
                                        OTP sent to the above email (Just now)
                                    </Typography>
                                    <MuiOtpInput
                                        TextFieldsProps={{
                                            type: 'number',
                                            className: 'input-otp',
                                        }}
                                        length={6}
                                        value={otp}
                                        onChange={setOtp}
                                        gap={1}
                                    />
                                    {isOtpSent && !!timeRemaining && (
                                        <Typography
                                            variant="body2"
                                            align="center"
                                        >
                                            {`Resend available in ${timeRemaining} 
                                        seconds`}
                                        </Typography>
                                    )}
                                    {isOtpSent && timeRemaining === 0 && (
                                        <Button
                                            variant="text"
                                            color="info"
                                            type="submit"
                                            onClick={handleOtp}
                                        >
                                            Resend Otp
                                        </Button>
                                    )}
                                </Stack>
                            </Card>
                        )}
                    </FormProvider>
                    <ButtonContainer
                        sx={{
                            position: 'fixed',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            backgroundColor: 'primary.dark',
                        }}
                    >
                        <Button
                            variant="contained"
                            fullWidth
                            onClick={handleVarifyOtp}
                            disabled={!emailMobileChangeRes}
                        >
                            CHANGE EMAIL
                        </Button>
                    </ButtonContainer>
                </Container>
            </Dialog>
            <EditSuccess
                isEditSuccessDialogOpen={isEditSuccessDialogOpen}
                setIsEditSuccessDialogOpen={setIsEditSuccessDialogOpen}
                updatedEmailOrNumber="email"
            />
        </>
    )
}

export const EditSuccess = ({
    isEditSuccessDialogOpen,
    setIsEditSuccessDialogOpen,
    updatedEmailOrNumber,
}: {
    isEditSuccessDialogOpen: boolean
    setIsEditSuccessDialogOpen: React.Dispatch<SetStateAction<boolean>>
    updatedEmailOrNumber: string
}) => {
    const { isMobile } = useViewPort()
    return (
        <Dialog
            open={isEditSuccessDialogOpen}
            onClose={() => setIsEditSuccessDialogOpen(false)}
            fullWidth
            maxWidth="md"
            fullScreen={isMobile}
            PaperProps={{
                sx: {
                    backgroundColor: 'common.black',
                },
            }}
        >
            <DialogTitle>
                <Stack
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={2}
                >
                    {/* <Typography variant="h5">Change Email Address</Typography> */}
                    <IconButton
                        onClick={() => {
                            setIsEditSuccessDialogOpen(false)
                        }}
                    >
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>

            <Container>
                <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    height="80vh"
                >
                    <Box
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                    >
                        <CheckCircle
                            sx={{ color: '#268653', fontSize: '54px' }}
                        />
                        <Box textAlign="center">
                            <Typography variant="h6">
                                {updatedEmailOrNumber === 'email'
                                    ? 'Email Address updated successfully!'
                                    : 'Mobile Number updated successfully!'}
                            </Typography>

                            <Typography fontSize={14}>
                                All further emails will be re-directed to the
                                new address.
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Dialog>
    )
}

const EditPhoneNoStyles = styled(Box)(({ theme }) => ({
    '.css-1nrlq1o-MuiFormControl-root': {
        width: '100%',
    },
}))
