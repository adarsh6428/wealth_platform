import { Box, Button, Card, Container, styled, Typography } from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useEffect, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { CountrySelect, InputWrapper, PhoneInput } from 'src/components'
import { useLogin } from './useLogin'

export default function Login() {
    const [showOtp, setShowOtp] = useState(false)
    const [showFace, setShowFace] = useState(false)
    const { loginForm } = useLogin()
    const [timeRemaining, setTimeRemaining] = useState(30)
    const { register, watch, setValue } = loginForm
    useEffect(() => {
        if (showOtp) {
            const remainingTimeTimer = setTimeout(() => {
                if (timeRemaining > 0) {
                    setTimeRemaining((prevTime) => prevTime - 1)
                }
            }, 1000)

            return () => {
                clearTimeout(remainingTimeTimer)
            }
        }
        return () => {}
    }, [showOtp, timeRemaining])

    return (
        <FormProvider {...loginForm}>
            <Container>
                <LoginContainerStyled>
                    <CountrySelect />
                    <Box className="login-container">
                        <Box
                            className="brand-logo"
                            component="img"
                            src="/assets/images/logo.png"
                        />

                        {showFace ? (
                            <Card className="faceIdVarification">
                                <Box className="biometric">
                                    <Box className="biometric-options">
                                        <Box
                                            component="img"
                                            src="/assets/images/faceID.png"
                                        />
                                    </Box>
                                    <Typography variant="h6">
                                        FACE ID
                                    </Typography>
                                </Box>
                            </Card>
                        ) : (
                            <>
                                <Typography variant="h3" className="title">
                                    Login to WealthRight
                                </Typography>
                                <Card className="card">
                                    {!showOtp ? (
                                        <>
                                            <PhoneInput
                                                name="phoneNumber"
                                                label="Phone"
                                            />
                                            <Button
                                                onClick={() => setShowOtp(true)}
                                                color="info"
                                                variant="contained"
                                            >
                                                Send OTP
                                            </Button>
                                        </>
                                    ) : (
                                        <>
                                            <InputWrapper label="OTP">
                                                <MuiOtpInput
                                                    length={6}
                                                    value={watch('otpValue')}
                                                    onChange={(values) => {
                                                        setValue(
                                                            'otpValue',
                                                            values
                                                        )
                                                    }}
                                                    gap={1}
                                                />
                                            </InputWrapper>

                                            <Button
                                                color="info"
                                                variant="contained"
                                            >
                                                Login
                                            </Button>
                                        </>
                                    )}
                                </Card>
                                {showOtp && (
                                    <Typography>
                                        Resend available in {timeRemaining}{' '}
                                        seconds
                                    </Typography>
                                )}
                                {showOtp && timeRemaining === 0 && (
                                    <Button variant="contained" color="info">
                                        Resend Otp
                                    </Button>
                                )}
                            </>
                        )}
                    </Box>
                    <Box className="biometric">
                        <Box className="biometric-options">
                            <Box
                                onClick={() => setShowFace(true)}
                                component="img"
                                src="/assets/images/faceID.png"
                            />
                            <Box
                                component="img"
                                src="/assets/images/touchID.png"
                            />
                        </Box>
                        <Typography variant="h6">
                            USE FACE ID / TOUCH ID
                        </Typography>
                    </Box>
                </LoginContainerStyled>
            </Container>
        </FormProvider>
    )
}

const LoginContainerStyled = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '85vh',
    padding: theme.spacing(2, 0),
    flexDirection: 'column',
    [theme.breakpoints.up('md')]: {
        justifyContent: 'center',
        gap: theme.spacing(5),
        maxWidth: '70%',
        margin: theme.spacing(0, 'auto'),
    },

    '.dropdown-container': {
        display: 'flex',
        justifyContent: 'center',
        marginBottom: theme.spacing(5),
        '.dropdown': {
            '.trigger-button': {},
            '.menu': {},
        },
    },
    '.login-container': {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: theme.spacing(2),
        '.title': {
            textAlign: 'center',
        },
        '.brand-logo': {
            width: 100,
        },

        '.card': {
            width: '100%',
            padding: theme.spacing(2),
            borderRadius: theme.spacing(2),
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(2),
            [theme.breakpoints.up('md')]: {
                '.card': {
                    width: 400,
                },
            },
        },
        [theme.breakpoints.up('md')]: {
            alignItems: 'center',
        },
    },

    '.biometric': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
        '.biometric-options': {
            display: 'flex',
            gap: theme.spacing(2),
            justifyContent: 'center',
        },
    },

    '.faceIdVarification': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '290px',
        width: '100%',
    },
}))
