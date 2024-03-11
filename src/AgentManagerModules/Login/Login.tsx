import { LoadingButton } from '@mui/lab'
import { Box, Button, Typography } from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { FormProvider } from 'react-hook-form'
import { CountrySelect, PasswordInput, TextInput } from 'src/components'
import { AgentOnboardingLoginStyles } from 'src/modules/AgentOnboarding'
import { useAgentManagerLogin } from '.'

export const AdminLogin = () => {
    const {
        agentManagerLoginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
        timeRemaining,
        handleVerifyOtp,
        sendAgentOTP,
        verifyAgentOtp,
    } = useAgentManagerLogin()

    return (
        <AgentOnboardingLoginStyles>
            <Box
                width="100%"
                component="img"
                className="cover-img-container"
                src="/assets/images/agent-manager-login.png"
            />
            <Box className="login-page-container">
                <FormProvider {...agentManagerLoginForm}>
                    <CountrySelect />
                    <Box className="custom-form">
                        <Typography variant="h3" className="form-page-title">
                            Login to
                            <br />
                            WealthRight
                        </Typography>
                        <form
                            className="login-form-container"
                            onSubmit={onFormSubmit}
                            autoComplete="off"
                        >
                            {isOtpSent ? (
                                <>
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
                                    <LoadingButton
                                        loading={verifyAgentOtp?.isLoading}
                                        variant="contained"
                                        className="submit-btn"
                                        onClick={handleVerifyOtp}
                                        disabled={otp.length !== 6}
                                    >
                                        Login
                                    </LoadingButton>
                                </>
                            ) : (
                                <>
                                    <TextInput
                                        label="Username / Email Address"
                                        name="userId"
                                        className="input-dark-bg"
                                        placeholder="Enter Username / Email Address"
                                        readOnly
                                        onFocus={(e) =>
                                            e.target.removeAttribute('readonly')
                                        }
                                    />
                                    <PasswordInput
                                        name="password"
                                        label="Password"
                                        className="input-dark-bg"
                                        placeholder="Enter Password"
                                        maxLength={20}
                                        readOnly
                                        onFocus={(e) =>
                                            e.target.removeAttribute('readonly')
                                        }
                                    />
                                    <LoadingButton
                                        loading={sendAgentOTP?.isLoading}
                                        className="submit-btn"
                                        variant="contained"
                                        type="submit"
                                    >
                                        Send OTP
                                    </LoadingButton>
                                </>
                            )}
                        </form>
                    </Box>
                </FormProvider>
            </Box>
        </AgentOnboardingLoginStyles>
    )
}
