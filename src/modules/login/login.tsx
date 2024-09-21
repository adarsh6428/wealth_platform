import { LoadingButton } from '@mui/lab'
import {
    Box,
    Button,
    Card,
    Container,
    Dialog,
    Stack,
    styled,
    Typography,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { FormProvider } from 'react-hook-form'
import { CountrySelect, InputWrapper, PhoneInput } from 'src/components'
import { useLogin } from './useLogin'

export default function Login() {
    const {
        timeRemaining,
        showFace,
        loginForm,
        onFormSubmit,
        isOtpSent,
        otp,
        setOtp,
        initiateFaceId,
        initiateTouchId,
        supportedBioMetric,
        userLoggedInData,
        sendAgentOTP,
        verifyAgentOtp,
        handleVerifyOtp,
    } = useLogin()
    return (
        <FormProvider {...loginForm}>
            <form onSubmit={onFormSubmit}>
                <Container>
                    <FaceIdDialog open={showFace} />
                    <LoginContainerStyled>
                        <CountrySelect />
                        <Stack className="login-container" gap={5}>
                            <Stack alignItems="center" gap={2}>
                                <Box
                                    className="brand-logo"
                                    component="img"
                                    src="/assets/images/logo.svg"
                                    alt="logo"
                                />
                                <Typography
                                    variant="h2"
                                    fontSize={36}
                                    fontWeight={900}
                                    align="center"
                                >
                                    Login to &lt;YourCompany&gt;
                                </Typography>
                            </Stack>
                            <Stack gap={2.5} width="100%">
                                <Card className="card">
                                    {!isOtpSent ? (
                                        <>
                                            <PhoneInput
                                                name="mobileNumber"
                                                label="Phone Number"
                                                variant="dark"
                                                numericOnly
                                                maxLength={10}
                                            />
                                            <LoadingButton
                                                color="info"
                                                variant="contained"
                                                type="submit"
                                                loading={
                                                    sendAgentOTP?.isLoading
                                                }
                                            >
                                                Send OTP
                                            </LoadingButton>
                                        </>
                                    ) : (
                                        <>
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

                                            {!isOtpSent && (
                                                <LoadingButton
                                                    loading={
                                                        verifyAgentOtp?.isLoading
                                                    }
                                                    color="info"
                                                    variant="contained"
                                                    type="submit"
                                                    disabled={otp.length !== 6}
                                                >
                                                    Login
                                                </LoadingButton>
                                            )}

                                            {isOtpSent && (
                                                <LoadingButton
                                                    loading={
                                                        verifyAgentOtp?.isLoading
                                                    }
                                                    color="info"
                                                    variant="contained"
                                                    onClick={handleVerifyOtp}
                                                    disabled={otp.length !== 6}
                                                >
                                                    Login
                                                </LoadingButton>
                                            )}
                                        </>
                                    )}
                                </Card>
                                {isOtpSent && !!timeRemaining && (
                                    <Typography variant="body2" align="center">
                                        Resend available in {timeRemaining}{' '}
                                        seconds
                                    </Typography>
                                )}
                            </Stack>
                            {isOtpSent && timeRemaining === 0 && (
                                <Button
                                    variant="contained"
                                    color="info"
                                    type="submit"
                                >
                                    Resend Otp
                                </Button>
                            )}
                        </Stack>
                        {userLoggedInData && (
                            <Stack mt="auto">
                                {supportedBioMetric === 'faceID' && (
                                    <Button
                                        variant="text"
                                        className="biometric-btn"
                                        onClick={initiateFaceId}
                                        startIcon={
                                            <Box
                                                component="img"
                                                src="/assets/icons/FaceID.svg"
                                            />
                                        }
                                    >
                                        USE FACE ID
                                    </Button>
                                )}
                                {supportedBioMetric === 'touchID' && (
                                    <Button
                                        variant="text"
                                        className="biometric-btn"
                                        onClick={initiateTouchId}
                                        startIcon={
                                            <Box
                                                component="img"
                                                src="/assets/icons/TouchID.svg"
                                            />
                                        }
                                    >
                                        USE TOUCH ID
                                    </Button>
                                )}
                            </Stack>
                        )}
                    </LoginContainerStyled>
                </Container>
            </form>
        </FormProvider>
    )
}

const FaceIdDialog = ({ open }: { open: boolean }) => (
    <Dialog
        fullWidth
        open={open}
        PaperProps={{
            sx: {
                aspectRatio: '1/1',
                borderRadius: 4,
            },
        }}
    >
        <Stack m="auto" alignItems="center" gap={2.5}>
            <Box
                component="img"
                src="/assets/images/faceID.png"
                height={64}
                sx={{
                    aspectRatio: '1/1',
                }}
            />
            <Typography variant="h6">FACE ID</Typography>
        </Stack>
    </Dialog>
)

const LoginContainerStyled = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: theme.spacing(5),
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
        alignItems: 'center',
        gap: theme.spacing(5),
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

    '.biometric-btn': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(1),
        justifyContent: 'center',
        '.MuiButton-startIcon': {
            marginLeft: 0,
            marginRight: 0,
        },
    },
}))
