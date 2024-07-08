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
    useTheme,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { SetStateAction, useEffect } from 'react'
import { FormProvider } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { Nullable } from 'src/utilities'
import { ButtonContainer, Header, PhoneInput, TextInput } from '../..'
import { useEditEmailPhoneDialog } from './useEditEmailPhoneDialog'

export const EditEmailPhoneNoDialog = ({
    currentEditPhoneDialog, // 'Email' | 'Phone'
    setCurrentEditPhoneDialog,
}: {
    currentEditPhoneDialog: Nullable<string>
    setCurrentEditPhoneDialog: React.Dispatch<SetStateAction<Nullable<string>>>
}) => {
    const theme = useTheme()
    const { isMobile } = useViewPort()
    const [searchParams] = useSearchParams()

    const {
        otp,
        setOtp,
        isOtpSent,
        agentDetails,
        handleSendOtp,
        timeRemaining,
        handleVerifyOtp,
        setTimeRemaining,
        handleCloseDialog,
        editEmailPhoneForm,
        emailMobileChangeRes,
        isEditSuccessDialogOpen,
        setIsEditSuccessDialogOpen,
    } = useEditEmailPhoneDialog({
        currentEditPhoneDialog,
        setCurrentEditPhoneDialog,
    })

    const mobNumber = agentDetails?.mobileNumber ?? ''
    const emailId = agentDetails?.emailId ?? ''

    useEffect(() => {
        let timer: string | number | NodeJS.Timeout | undefined
        if (isOtpSent && timeRemaining > 0) {
            timer = setTimeout(() => {
                setTimeRemaining(timeRemaining - 1)
            }, 1000)
        }
        return () => clearTimeout(timer)
    }, [isOtpSent, setTimeRemaining, timeRemaining])

    return (
        <>
            <Dialog
                open={!!searchParams.get('update-mobile-address')}
                onClose={() => handleCloseDialog()}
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
                            title: `Change ${currentEditPhoneDialog === 'Email' ? 'Email Address' : 'Phone Number'}`,
                            subtitle: `${agentDetails?.firstName} ${agentDetails?.lastName}`,
                        },
                        iconAction: {
                            primary: () => handleCloseDialog(),
                        },
                    }}
                />

                <Container>
                    <Box py={3}>
                        <Typography variant="body1" color="common.lightgrey">
                            {`Current ${currentEditPhoneDialog}`}
                        </Typography>
                        <Typography variant="h6">
                            {currentEditPhoneDialog === 'Email'
                                ? emailId
                                : mobNumber}
                        </Typography>
                    </Box>
                    <Divider />
                    <FormProvider {...editEmailPhoneForm}>
                        {currentEditPhoneDialog === 'Mobile' && (
                            <Stack py={3}>
                                <PhoneInput
                                    label="New Phone Number"
                                    name="mobileNumber"
                                    placeholder="Enter phone number"
                                    variant="light"
                                    numericOnly
                                    maxLength={10}
                                    autoComplete="off"
                                    // sx={{ width: '100%' }}
                                />
                            </Stack>
                        )}

                        {currentEditPhoneDialog === 'Email' && (
                            <Stack py={3}>
                                <TextInput
                                    name="emailId"
                                    label="New Email"
                                    placeholder="Enter Email"
                                    variant="light"
                                    maxLength={50}
                                    autoComplete="off"
                                />
                            </Stack>
                        )}

                        <Button
                            sx={{
                                background: 'none',
                                border: `1px solid ${theme.palette.info.light}`,
                                color: theme.palette.info.light,
                            }}
                            fullWidth
                            onClick={handleSendOtp}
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
                                        OTP sent to the above{' '}
                                        {currentEditPhoneDialog} (Just now)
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
                                                setTimeRemaining(
                                                    parseInt(
                                                        emailMobileChangeRes.expiryTimer,
                                                        10
                                                    )
                                                )
                                                handleSendOtp()
                                            }}
                                        >
                                            Resend OTP
                                        </Button>
                                    )}
                                </Stack>
                            </Card>
                        )}
                    </FormProvider>

                    {emailMobileChangeRes && (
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
                                onClick={handleVerifyOtp}
                            >
                                {currentEditPhoneDialog === 'Email'
                                    ? 'Change Email Address'
                                    : 'Change Phone Number'}
                            </Button>
                        </ButtonContainer>
                    )}
                </Container>
            </Dialog>

            <EditMobileEmailSuccess
                isEditSuccessDialogOpen={isEditSuccessDialogOpen}
                setIsEditSuccessDialogOpen={setIsEditSuccessDialogOpen}
                updatedEmailOrNumber={currentEditPhoneDialog}
            />
        </>
    )
}

export const EditMobileEmailSuccess = ({
    isEditSuccessDialogOpen,
    setIsEditSuccessDialogOpen,
    updatedEmailOrNumber,
}: {
    isEditSuccessDialogOpen: boolean
    setIsEditSuccessDialogOpen: React.Dispatch<SetStateAction<boolean>>
    updatedEmailOrNumber: Nullable<string>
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
                                {updatedEmailOrNumber === 'Email'
                                    ? 'Email Address updated successfully!'
                                    : 'Mobile Number updated successfully!'}
                            </Typography>

                            <Typography fontSize={14}>
                                {`All further ${
                                    updatedEmailOrNumber === 'Email'
                                        ? 'emails'
                                        : 'SMS'
                                }
                                will be re-directed to the new ${
                                    updatedEmailOrNumber === 'Email'
                                        ? 'Email'
                                        : 'Phone Number'
                                }.`}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Dialog>
    )
}
