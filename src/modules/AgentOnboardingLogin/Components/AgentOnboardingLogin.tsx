import { LoadingButton } from '@mui/lab'
import { Box, Stack, Typography, styled } from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { FormProvider } from 'react-hook-form'
import { CountrySelect, TextInput } from 'src/components'
import { useAgentLogin } from '..'

export const AgentOnboardingLogin = () => {
    const {
        agentLoginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
        sendAgentOTP,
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
                    <Typography className="form-page-title">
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
                                <Typography>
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
                                <LoadingButton
                                    variant="contained"
                                    className="submit-btn"
                                    type="submit"
                                >
                                    Login
                                </LoadingButton>
                            </>
                        ) : (
                            <>
                                <TextInput
                                    label="Phone Number"
                                    name="mobileNumber"
                                    className="input-dark-bg input"
                                    placeholder="Enter Phone Number"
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
        marginTop: theme.spacing(8),
    },
    '.login-page-container': {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        gap: 40,
        padding: theme.spacing(2),
        '.custom-form': {
            marginTop: theme.spacing(6),
            [theme.breakpoints.up('md')]: {
                marginTop: theme.spacing(16),
            },
        },
        '& .logo': {
            width: 80,
            marginTop: theme.spacing(6),
            [theme.breakpoints.up('md')]: {
                marginTop: theme.spacing(12),
            },
        },
        '& .form-page-title': {
            fontSize: '28px',
            fontWeight: 900,
            textAlign: 'center',
            [theme.breakpoints.up('md')]: {
                fontSize: theme.spacing(5),
            },
        },
        '& .login-form-container, & form': {
            minWidth: '40%',
            minHeight: 250,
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
            },
        },
    },
}))
