import { Box, Container } from '@mui/material'
import { OTPForm } from '.'
import { useHandleInsuranceAuth } from '../Hooks'
import { InsuranceAuthFooter } from './Footer'
import { InsuranceAuthHeader } from './Header'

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

    return (
        <Box sx={{ maxWidth: '600px', margin: 'auto' }}>
            <InsuranceAuthHeader />

            <Container>
                {isOtpSent ? (
                    <OTPForm
                        otp={otp}
                        setOtp={setOtp}
                        authForm={authForm}
                        setIsOtpSent={setIsOtpSent}
                        timeRemaining={timeRemaining}
                        setTimeRemaining={setTimeRemaining}
                        handleSendOTP={handleSendOTP}
                    />
                ) : null}
            </Container>

            <InsuranceAuthFooter
                isOtpSent={isOtpSent}
                handleSendOTP={handleSendOTP}
                handleVerifyOTP={handleVerifyOTP}
                otp={otp}
            />
        </Box>
    )
}
