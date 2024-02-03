import { Box, Typography } from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { FormProvider } from 'react-hook-form'
import { CountrySelect, PasswordInput, TextInput } from 'src/components'
import { AgentOnboardingLoginStyles } from 'src/modules/AgentOnboardingLogin'
import { useAgentManagerLogin } from './useAgentManagerLogin'

export const AdminLogin = () => {
    const { agentManagerLoginForm, onFormSubmit, isOtpSent, otp, setOtp } =
        useAgentManagerLogin()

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
                                    <button
                                        className="submit-btn"
                                        type="submit"
                                    >
                                        Login
                                    </button>
                                </>
                            ) : (
                                <>
                                    <TextInput
                                        label="Username / Email Address"
                                        name="userId"
                                        className="input-dark-bg"
                                        placeholder="Enter Username / Email Address"
                                    />
                                    <PasswordInput
                                        name="password"
                                        label="Password"
                                        className="input-dark-bg"
                                        placeholder="Enter Password"
                                        maxLength={20}
                                    />
                                    <button
                                        className="submit-btn"
                                        type="submit"
                                    >
                                        Send OTP
                                    </button>
                                </>
                            )}
                        </form>
                    </Box>
                </FormProvider>
            </Box>
        </AgentOnboardingLoginStyles>
    )
}
