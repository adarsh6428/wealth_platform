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
import { useViewPort } from 'src/hooks'

const TermsAndConditions = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isMobile } = useViewPort()
    const [searchParams] = useSearchParams()

    const isOpen = searchParams.get('conditionsOpen')

    return (
        <Dialog
            open={!!isOpen}
            onClose={() => navigate(-1)}
            fullScreen={isMobile}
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
                    <Typography variant="body1" fontWeight={700} mt={1}>
                        &lt;LEGAL INPUTS REQUIRED&gt;
                    </Typography>
                    <Typography variant="body2">
                        I, [Client&apos;s Name], hereby declare and authorize
                        [Agent&apos;s Name/Company], hereinafter referred to as
                        the &quot;Agent&quot;, to collect and process my
                        personal data for the purpose of suggesting products and
                        selling them to me. By providing this authorization, I
                        acknowledge and agree to the following terms and
                        conditions:
                    </Typography>
                    <Typography variant="body1" fontWeight={700} mt={1}>
                        &lt;LEGAL INPUTS REQUIRED&gt;
                    </Typography>
                    <Typography variant="body2">
                        1. Consent to Data Collection: I grant the Agent
                        permission to collect, store, and process my personal
                        data, including but not limited to my name, contact
                        information, purchase history, browsing behavior, and
                        any other relevant information required for the purpose
                        of product recommendations.
                    </Typography>
                    <Typography variant="body1" fontWeight={700} mt={1}>
                        &lt;LEGAL INPUTS REQUIRED&gt;
                    </Typography>
                    <Typography variant="body2">
                        1. Purpose of Data Usage: I understand and acknowledge
                        that the Agent will utlize my personal data to suggest
                        products tailored to my preferences, interests and
                        needs. These recommendations may be based on my past
                        purchases, browsing history, demographic information,
                        and other relevant factors.
                    </Typography>
                    <Typography variant="body1" fontWeight={700} mt={1}>
                        &lt;LEGAL INPUTS REQUIRED&gt;
                    </Typography>
                    <Typography variant="body2">
                        1. Data Processing and Analysis: The Agent is authoruzed
                        to analyze my personal data using algorithms, artificial
                        intelligence, and machine learning techniques to
                        generate personalized product recommendations. This
                        analysis may involve identifying patterns, preferences,
                        and
                    </Typography>
                    <Typography variant="body1" fontWeight={700} mt={1}>
                        &lt;LEGAL INPUTS REQUIRED&gt;
                    </Typography>
                    <Typography variant="body2">
                        1. Consent to Data Collection: I grant the Agent
                        permission to collect, store, and process my personal
                        data, including but not limited to my name, contact
                        information, purchase history, browsing history, and any
                        other relevant information required for the purpose of
                        product recommendations.
                    </Typography>
                    <Typography variant="body1" fontWeight={700}>
                        &lt;LEGAL INPUTS REQUIRED&gt;
                    </Typography>
                    <Typography variant="body2">
                        1. Purpose of Data Usage: I understand and acknowledge
                        that the Agent will utlize my personal data to suggest
                        products tailored to my preferences, interests and
                        needs. These recommendations may be based on my past
                        purchases, browsing history, demographic information,
                        and other relevant factors.
                    </Typography>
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
}: {
    otp: string
    setOtp: React.Dispatch<SetStateAction<string>>
    authForm: UseFormReturn<{ confirmation: boolean }, undefined, undefined>
    setIsOtpSent: React.Dispatch<SetStateAction<boolean>>
    timeRemaining: number
    setTimeRemaining: React.Dispatch<SetStateAction<number>>
    handleSendOTP: () => void
}) => {
    const [searchParams, setSearchParams] = useSearchParams()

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
                                    // setConditionsDialogOpen(true)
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

            <TermsAndConditions />
        </Stack>
    )
}
