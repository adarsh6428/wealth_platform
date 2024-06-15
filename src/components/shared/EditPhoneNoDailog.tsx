import { Close } from '@mui/icons-material'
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
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useViewPort } from 'src/hooks'
import { PhoneInput } from '..'

export const EditPhoneNo = () => {
    const [isEditPhoneDialogOpen, setIsEditPhoneDialogOpen] = useState(true)
    const { isMobile } = useViewPort()
    const methods = useForm()
    const [otp, setOtp] = useState('')
    const [timeRemaining, setTimeRemaining] = useState(0)
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)

    const onFormSubmit = () => {
        // console.log('Form Data:', data)
    }

    return (
        <EditPhoneNoStyles>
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
                        <Typography variant="h5">
                            Change Phone Number
                        </Typography>
                        <IconButton
                            onClick={() => {
                                setIsEditPhoneDialogOpen(false)
                            }}
                        >
                            <Close />
                        </IconButton>
                    </Stack>
                </DialogTitle>

                <Container>
                    <Box py={3}>
                        <Typography>Permanent Address</Typography>
                        <Typography variant="h6">+91 92484 92591</Typography>
                    </Box>
                    <Divider />
                    <FormProvider {...methods}>
                        <form onSubmit={methods.handleSubmit(onFormSubmit)}>
                            <Box py={3} width="100%">
                                <PhoneInput
                                    label="Phone *"
                                    name="mobileNo"
                                    placeholder="Enter phone number"
                                    variant="dark"
                                    numericOnly
                                    maxLength={10}
                                    sx={{ width: '100% !important' }}
                                />
                            </Box>

                            <Button
                                type="submit"
                                variant="contained"
                                color="primary"
                                fullWidth
                            >
                                CONFIRM WITH OTP
                            </Button>

                            <Card sx={{ p: 2, mt: 3, borderRadius: '18px' }}>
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
                </Container>
            </Dialog>
        </EditPhoneNoStyles>
    )
}

export const EditPhoneNoStyles = styled(Box)(({ theme }) => ({
    '.css-1nrlq1o-MuiFormControl-root': {
        width: '100%',
    },
    '.login-form-container': {
        minWidth: '40%',
        // minHeight: 250,
        justifyContent: 'space-between',
        display: 'flex',
        flexDirection: 'column',
        padding: theme.spacing(2.5),
        borderRadius: theme.spacing(2),
        background: theme.palette.common.black,
        gap: theme.spacing(2),
        maxWidth: '400px',
        '& label': {
            lineHeight: 2,
        },
        '& .input-otp .MuiInputBase-root': {
            border: `1px solid ${theme.palette.common.white}`,
            borderRadius: theme.spacing(1),
        },
        '& .input-dark-bg': {
            border: `1px solid ${theme.palette.common.white}`,
            borderRadius: theme.spacing(1),
            '&:focus input': {
                outline: 'none',
            },
        },
    },
}))
