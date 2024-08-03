import { Close, West } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Card,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { SetStateAction } from 'react'
import { FormProvider, UseFormReturn } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CheckboxInput, InputWrapper } from 'src/components'
import { maskPhoneNumber } from 'src/utilities'
import { InsuranceTermsConditionContent } from './TermsConditionsContent'

const TermsAndConditions = ({
    customerName,
    agentName,
    agentCompany,
}: {
    customerName: string
    agentName: string
    agentCompany: string
}) => {
    const theme = useTheme()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const isOpen = searchParams.get('conditionsOpen')

    return (
        <Dialog
            open={!!isOpen}
            onClose={() => navigate(-1)}
            fullScreen
            PaperProps={{
                style: {
                    backgroundColor: theme.palette.background.default,
                },
            }}
        >
            <DialogTitle>
                <Stack
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Typography variant="h6">
                        Transaction&apos;s Terms & Conditions
                    </Typography>
                    <IconButton onClick={() => navigate(-1)}>
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <DialogContent>
                <Stack gap={0.5}>
                    {InsuranceTermsConditionContent.map((item) => (
                        <>
                            <Typography variant="body1" fontWeight={700} mt={1}>
                                {item.title}
                            </Typography>
                            <Typography variant="body2">
                                {item.description(
                                    customerName,
                                    agentName,
                                    agentCompany
                                )}
                            </Typography>
                        </>
                    ))}
                </Stack>
            </DialogContent>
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
    phoneNumber,
    customerName,
    agentName,
}: {
    otp: string
    setOtp: React.Dispatch<SetStateAction<string>>
    authForm: UseFormReturn<{ confirmation: boolean }, undefined, undefined>
    setIsOtpSent: React.Dispatch<SetStateAction<boolean>>
    timeRemaining: number
    setTimeRemaining: React.Dispatch<SetStateAction<number>>
    handleSendOTP: () => void
    phoneNumber: string
    customerName: string
    agentName: string
}) => {
    const [searchParams, setSearchParams] = useSearchParams()

    return (
        <Stack alignItems="flex-start" p={2} gap={2}>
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
                            <Box
                                sx={{
                                    color: 'info.main',
                                    textDecoration: 'underline',
                                }}
                                component="span"
                                onClick={(e) => {
                                    e.preventDefault()
                                    searchParams.set('conditionsOpen', 'true')
                                    setSearchParams(searchParams)
                                }}
                            >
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
                            OTP sent to {maskPhoneNumber(phoneNumber)}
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
                customerName={customerName}
                agentName={agentName}
                agentCompany="WealthRight"
            />
        </Stack>
    )
}
