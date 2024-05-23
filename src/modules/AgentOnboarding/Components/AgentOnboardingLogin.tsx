import { LoadingButton } from '@mui/lab'
import { Box, Button, Stack, Typography, styled } from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { FormProvider } from 'react-hook-form'
import { CountrySelect, PhoneInput } from 'src/components'
import { useAgentLogin } from '..'

export const AgentOnboardingLogin = () => {
    const {
        agentLoginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
        timeRemaining,
        handleVerifyOtp,
        sendAgentOTP,
        verifyAgentOtp,
    } = useAgentLogin()

    return (
        <AgentOnboardingLoginStyles>
            <Box
                width="100%"
                component="img"
                className="cover-img-container"
                src="/assets/images/AgentOnBoardingLogin.png"
            />
            <Box className="login-page-container">
                <FormProvider {...agentLoginForm}>
                    <CountrySelect />
                    <img
                        src="/assets/images/logo.svg"
                        className="logo"
                        alt="WealthRight Logo"
                    />
                    <Typography variant="h3" className="form-page-title">
                        Login to
                        <br />
                        WealthRight
                    </Typography>

                    <Stack
                        component="form"
                        className="login-form-container"
                        onSubmit={onFormSubmit}
                    >
                        {isOtpSent ? (
                            <>
                                <Typography variant="body1">
                                    A 6-digit OTP has been sent across to your
                                    login email address.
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
                                    <Typography variant="body2" align="center">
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
                                <PhoneInput
                                    label="Phone Number"
                                    name="mobileNumber"
                                    className="input-dark-bg input"
                                    placeholder="Enter Phone Number"
                                    autoComplete="off"
                                    maxLength={10}
                                    readOnly
                                    numericOnly
                                    onFocus={(e) =>
                                        e.target.removeAttribute('readonly')
                                    }
                                />
                                <LoadingButton
                                    loading={sendAgentOTP?.isLoading}
                                    variant="contained"
                                    type="submit"
                                >
                                    Send OTP
                                </LoadingButton>
                            </>
                        )}
                    </Stack>
                </FormProvider>
            </Box>
        </AgentOnboardingLoginStyles>
    )
}

export const AgentOnboardingLoginStyles = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    minHeight: '100vh',
    background: theme.palette.common.darkBlue,
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: '5fr 4fr',
    },
    '.cover-img-container': {
        display: 'none',
        [theme.breakpoints.up('md')]: {
            display: 'block',
            height: '100vh',
            position: 'sticky',
            top: 0,
            objectFit: 'cover',
            objectPosition: 'center',
        },
    },
    '.country-select': {
        marginTop: theme.spacing(2),
        [theme.breakpoints.up('md')]: {
            marginTop: theme.spacing(4),
        },
        [theme.breakpoints.up('xl')]: {
            marginTop: theme.spacing(8),
            marginBottom: theme.spacing(8),
        },
    },
    '.login-page-container': {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(4),
        padding: theme.spacing(2),
        '.custom-form': {
            marginTop: theme.spacing(6),
            [theme.breakpoints.up('xl')]: {
                marginTop: theme.spacing(16),
            },
        },
        '& .logo': {
            width: 80,
            marginTop: theme.spacing(6),
            [theme.breakpoints.up('xl')]: {
                marginTop: theme.spacing(12),
            },
        },
        '& .form-page-title': {
            fontWeight: 900,
            textAlign: 'center',
        },
        '& .login-form-container, & form': {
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
            '.input-otp .MuiInputBase-root': {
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
            '& .submit-btn': {
                padding: '12px',
                background: theme.palette.info.dark,
                color: theme.palette.common.white,
                border: 0,
                fontSize: '1em',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                fontWeight: 700,
                fontFamily: 'Inter',
                borderRadius: '32px',
                '&:disabled': {
                    backgroundColor: theme.palette.common.darkBlue,
                },
            },
        },
    },
}))
