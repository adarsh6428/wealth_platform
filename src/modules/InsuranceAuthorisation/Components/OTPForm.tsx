import { West } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Card,
    Dialog,
    DialogTitle,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { SetStateAction, useState } from 'react'
import { FormProvider, UseFormReturn } from 'react-hook-form'
import { CheckboxInput, InputWrapper } from 'src/components'

const TermsAndConditions = ({
    isOpen,
    setIsOpen,
}: {
    isOpen: boolean
    setIsOpen: React.Dispatch<SetStateAction<boolean>>
}) => {
    const theme = useTheme()

    return (
        <Dialog
            open={isOpen}
            onClose={() => setIsOpen(false)}
            fullScreen
            PaperProps={{
                style: {
                    padding: theme.spacing(3),
                    backgroundColor: 'background.default',
                },
            }}
        >
            <DialogTitle>
                <Stack alignItems="center" justifyContent="space-between">
                    <Typography variant="h5">
                        Transaction&apos;s Terms & Conditions
                    </Typography>
                </Stack>
            </DialogTitle>
        </Dialog>
    )
}

export const OTPForm = ({
    otp,
    setOtp,
    authForm,
    setIsOtpSent,
    timeRemaining,
    setTimeRemaining,
    handleSendOTP,
}: {
    otp: string
    setOtp: React.Dispatch<SetStateAction<string>>
    authForm: UseFormReturn<{ confirmation: boolean }, undefined, undefined>
    setIsOtpSent: React.Dispatch<SetStateAction<boolean>>
    timeRemaining: number
    setTimeRemaining: React.Dispatch<SetStateAction<number>>
    handleSendOTP: () => void
}) => {
    const [conditionsDialogOpen, setConditionsDialogOpen] =
        useState<boolean>(false)

    return (
        <Stack alignItems="flex-start" gap={2}>
            <IconButton
                onClick={() => {
                    setTimeRemaining(0)
                    setIsOtpSent(false)
                    setOtp('')
                    authForm.reset()
                }}
                sx={{ padding: 0 }}
            >
                <West />
            </IconButton>
            <Typography variant="h5">Approval with OTP</Typography>
            <FormProvider {...authForm}>
                <CheckboxInput
                    color="info"
                    label={
                        <Typography variant="body2">
                            I confirm that I have reviewed all the information
                            diligently and I agree to the{' '}
                            <Box onClick={() => setConditionsDialogOpen(true)}>
                                purchase terms and conditions
                            </Box>
                        </Typography>
                    }
                    // label="I confirm that I have reviewed all the information diligently and I agree to the purchase terms and conditions"
                    name="confirmation"
                    formControlProps={{
                        sx: { alignItems: 'flex-start' },
                    }}
                />
                <Card sx={{ p: 2, borderRadius: 3 }}>
                    <Stack gap={2} alignItems="flex-start">
                        <Typography variant="body1">
                            OTP sent to XXXXX X3010
                        </Typography>
                        <InputWrapper label="OTP">
                            <MuiOtpInput
                                autoFocus
                                TextFieldsProps={{
                                    type: 'number',
                                }}
                                length={6}
                                value={otp}
                                onChange={setOtp}
                                gap={1}
                            />
                        </InputWrapper>
                        {timeRemaining === 0 ? (
                            <LoadingButton
                                variant="text"
                                onClick={handleSendOTP}
                                sx={{ p: 0 }}
                            >
                                Resend OTP
                            </LoadingButton>
                        ) : (
                            <Typography variant="body2">
                                Resend available in {timeRemaining} seconds
                            </Typography>
                        )}
                    </Stack>
                </Card>
            </FormProvider>

            <TermsAndConditions
                isOpen={conditionsDialogOpen}
                setIsOpen={setConditionsDialogOpen}
            />
        </Stack>
    )
}
