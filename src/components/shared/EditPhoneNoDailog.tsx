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
import { SetStateAction, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useViewPort } from 'src/hooks'
import { ButtonContainer, PhoneInput, TextInput } from '..'

export const EditPhoneNo = ({
    isEditPhoneDialogOpen,
    setIsEditPhoneDialogOpen,
}: {
    isEditPhoneDialogOpen: boolean
    setIsEditPhoneDialogOpen: React.Dispatch<SetStateAction<boolean>>
}) => {
    const { isMobile } = useViewPort()
    const methods = useForm()
    const [otp, setOtp] = useState('')
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const onFormSubmit = () => {
        // console.log('Form Data:', data)
    }

    const theme = useTheme()

    return (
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
            <DialogTitle>
                <Stack
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                    gap={2}
                >
                    <Typography variant="h5">Change Phone Number</Typography>
                    <IconButton
                        onClick={() => {
                            setIsEditPhoneDialogOpen(false)
                        }}
                    >
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <EditPhoneNoStyles>
                <Container>
                    <Box py={3}>
                        <Typography variant="body1" color="common.lightgrey">
                            Permanent Address
                        </Typography>
                        <Typography variant="h6">+91 92484 92591</Typography>
                    </Box>
                    <Divider />
                    <FormProvider {...methods}>
                        <form onSubmit={methods.handleSubmit(onFormSubmit)}>
                            <Box py={3}>
                                <PhoneInput
                                    label="New Phone Number"
                                    name="mobileNo"
                                    placeholder="Enter phone number"
                                    variant="dark"
                                    numericOnly
                                    maxLength={10}
                                />
                            </Box>

                            <Button
                                type="submit"
                                sx={{
                                    background: 'none',
                                    border: `1px solid ${theme.palette.info.light}`,
                                    color: theme.palette.info.light,
                                }}
                                fullWidth
                            >
                                CONFIRM WITH OTP
                            </Button>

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
                                        A 6-digit OTP has been sent across to
                                        your login email address.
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
                                        >
                                            Resend Otp
                                        </Button>
                                    )}
                                    {/* <LoadingButton
                                        loading={verifyAgentOtp?.isLoading}
                                        variant="contained"
                                        className="submit-btn"
                                        onClick={handleVerifyOtp}
                                        disabled={otp.length !== 6}
                                    >
                                        Login
                                    </LoadingButton> */}
                                </Stack>
                            </Card>
                        </form>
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
                            // href={`/${customerId}/motor-insurance/vehicle-model?make=${vehicleData.make}`}
                            fullWidth
                            // disabled={!vehicleData.make}
                        >
                            CHANGE PHONE NUMBER
                        </Button>
                    </ButtonContainer>
                </Container>
            </EditPhoneNoStyles>
        </Dialog>
    )
}

export const EditEmailId = ({
    isEditEmailDialogOpen,
    setIsEditEmailDialogOpen,
}: {
    isEditEmailDialogOpen: boolean
    setIsEditEmailDialogOpen: React.Dispatch<SetStateAction<boolean>>
}) => {
    const { isMobile } = useViewPort()
    const methods = useForm()
    const [otp, setOtp] = useState('')
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const [isEditSuccessDialogOpen, setIsEditSuccessDialogOpen] =
        useState(false)

    const onFormSubmit = () => {
        // console.log('Form Data:', data)
    }
    const theme = useTheme()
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
                <DialogTitle>
                    <Stack
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                        gap={2}
                    >
                        <Typography variant="h5">
                            Change Email Address
                        </Typography>
                        <IconButton
                            onClick={() => {
                                setIsEditEmailDialogOpen(false)
                            }}
                        >
                            <Close />
                        </IconButton>
                    </Stack>
                </DialogTitle>

                <Container>
                    <Box py={3}>
                        <Typography variant="body1" color="common.lightgrey">
                            Current Email Address
                        </Typography>
                        <Typography variant="h6">+91 92484 92591</Typography>
                    </Box>
                    <Divider />
                    <FormProvider {...methods}>
                        <form onSubmit={methods.handleSubmit(onFormSubmit)}>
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
                            >
                                CONFIRM WITH OTP
                            </Button>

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
                                        A 6-digit OTP has been sent across to
                                        your login email address.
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
                                        >
                                            Resend Otp
                                        </Button>
                                    )}
                                    {/* <LoadingButton
                                        loading={verifyAgentOtp?.isLoading}
                                        variant="contained"
                                        className="submit-btn"
                                        onClick={handleVerifyOtp}
                                        disabled={otp.length !== 6}
                                    >
                                        Login
                                    </LoadingButton> */}
                                </Stack>
                            </Card>
                        </form>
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
                            // href={`/${customerId}/motor-insurance/vehicle-model?make=${vehicleData.make}`}
                            fullWidth
                            // disabled={!vehicleData.make}
                            onClick={() => setIsEditSuccessDialogOpen(true)}
                        >
                            CHANGE EMAIL
                        </Button>
                    </ButtonContainer>
                </Container>
            </Dialog>
            <EditSuccess
                isEditSuccessDialogOpen={isEditSuccessDialogOpen}
                setIsEditSuccessDialogOpen={setIsEditSuccessDialogOpen}
            />
        </>
    )
}

export const EditSuccess = ({
    isEditSuccessDialogOpen,
    setIsEditSuccessDialogOpen,
}: {
    isEditSuccessDialogOpen: boolean
    setIsEditSuccessDialogOpen: React.Dispatch<SetStateAction<boolean>>
}) => {
    const { isMobile } = useViewPort()
    const methods = useForm()
    const [otp, setOtp] = useState('')
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)

    const onFormSubmit = () => {
        // console.log('Form Data:', data)
    }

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
                                Email Address updated successfully!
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
