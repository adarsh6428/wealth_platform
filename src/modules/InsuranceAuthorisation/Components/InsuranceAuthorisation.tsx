import { CheckCircle } from '@mui/icons-material'
import {
    Box,
    Container,
    Dialog,
    DialogContent,
    Divider,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { OTPForm, ProposalDocumentFormData } from '.'
import { useHandleInsuranceAuth, useProposalCustomerData } from '../Hooks'
import { InsuranceAuthFooter } from './Footer'
import { InsuranceAuthHeader } from './Header'

const VerificationSuccessful = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isMobile } = useViewPort()
    const [searchParams] = useSearchParams()

    const isOpen = searchParams.get('success')

    return (
        <Dialog
            open={!!isOpen}
            onClose={() => navigate(-1)}
            fullScreen={isMobile}
            PaperProps={{
                style: {
                    backgroundColor: theme.palette.success.light,
                    textAlign: 'center',
                },
            }}
        >
            <DialogContent>
                <Stack
                    height="100%"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    gap={3}
                >
                    <IconButton
                        sx={{
                            backgroundColor: theme.palette.common.white,
                            width: '64px',
                            height: '64px',
                            boxShadow: '0 10px 12px rgba(0,0,0,0.1)',
                        }}
                    >
                        <CheckCircle
                            sx={{
                                color: theme.palette.common.lightGreen2,
                                fontSize: '44px',
                            }}
                        />
                    </IconButton>
                    <Typography variant="h4">
                        Life Insurance Purchase Approved!
                    </Typography>
                    <Typography variant="body1">
                        Thank you for choosing WealthRight.
                    </Typography>
                    <Divider sx={{ marginY: theme.spacing(2) }} flexItem />
                    <Typography variant="h4">
                        &lt;HDFC Click 2 ProtectLife&gt;
                    </Typography>
                    <Typography variant="body1">
                        Further details and documents are available with your
                        agent - Rohan.
                    </Typography>
                </Stack>
            </DialogContent>
        </Dialog>
    )
}

export const InsuranceAuthorisation = () => {
    const {
        otp,
        setOtp,
        authForm,
        isOtpSent,
        setIsOtpSent,
        handleSendOTP,
        timeRemaining,
        handleVerifyOTP,
        setTimeRemaining,
    } = useHandleInsuranceAuth()

    const { customerData, agentDetails } = useProposalCustomerData()

    const customerName = `${customerData?.firstName} ${customerData?.lastName}`
    const agentName = `${agentDetails?.firstName} ${agentDetails?.lastName}`

    return (
        <Box sx={{ maxWidth: '600px', margin: 'auto' }}>
            <InsuranceAuthHeader customerName={customerName} />

            {!isOtpSent ? (
                <ProposalDocumentFormData />
            ) : (
                <Container>
                    <OTPForm
                        otp={otp}
                        setOtp={setOtp}
                        authForm={authForm}
                        setIsOtpSent={setIsOtpSent}
                        timeRemaining={timeRemaining}
                        setTimeRemaining={setTimeRemaining}
                        handleSendOTP={handleSendOTP}
                    />
                </Container>
            )}

            <InsuranceAuthFooter
                isOtpSent={isOtpSent}
                handleSendOTP={handleSendOTP}
                handleVerifyOTP={handleVerifyOTP}
                otp={otp}
                agentName={agentName}
                agentId={agentDetails?.userId ?? ''}
            />

            <VerificationSuccessful />
        </Box>
    )
}
