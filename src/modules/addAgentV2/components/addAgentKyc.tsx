import { InfoOutlined, PriorityHighOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Dialog,
    Divider,
    FormControlLabel,
    FormHelperText,
    Grid,
    IconButton,
    Stack,
    Switch,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useEffect, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer, InputWrapper, PasswordInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useAgentBoardingContext } from 'src/providers'
import { useAddAgentContext } from 'src/providers/addAgent'
import { useAddAgentKyc } from '../hooks/useAddAgentKyc'
import { AgentKycSummaryDetails } from './agentKycSummaryDetails'

export function AddAgentKyc() {
    const { AgentData } = useAddAgentContext()
    const { agentDetailAPI } = useAgentBoardingContext()

    return (
        <StyledKYCFormStep>
            {!AgentData?.iskyc ? (
                <Box flex={1}>
                    <Typography
                        padding="16px 0px 0px 16px"
                        className="dialog-label"
                        variant="h3"
                    >
                        Let&apos;s do your KYC first..
                    </Typography>
                    <KYCForm />
                </Box>
            ) : (
                <AgentKycSummaryDetails />
            )}
        </StyledKYCFormStep>
    )
}

const KYCForm = () => {
    const [timeRemaining, setTimeRemaining] = useState(30)
    const {
        register,
        watch,
        isValid,
        form,
        otp,
        setOtp,
        otpError,
        sendOtpResponse,
        isOtpSent,
        requestOtpForKyc,
        requestClientData,
        sendValuesForAgentKyc,
        verifyAgentOtp,
    } = useAddAgentKyc({
        setTimeRemaining,
    })

    const { isDesktop } = useViewPort()
    const { AgentData } = useAddAgentContext()
    const { isMobile } = useViewPort()

    useEffect(() => {
        if (isOtpSent) {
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
    }, [isOtpSent, timeRemaining])

    return (
        <Stack height="100%">
            {AgentData?.customerId ? (
                <AgentKycSummaryDetails />
            ) : (
                <FormProvider {...form}>
                    <>
                        <Grid
                            sx={{ minHeight: '100dvh' }}
                            container
                            spacing={2}
                        >
                            <Grid item xs={12} md={11} lg={9} xl={7}>
                                <Stack
                                    className="form-container"
                                    component="form"
                                    onSubmit={requestOtpForKyc}
                                >
                                    <Card className="kyc-form">
                                        {!isOtpSent || isDesktop ? (
                                            <Grid container spacing={2}>
                                                <Grid item md={6} width="100%">
                                                    <Stack>
                                                        <PasswordInput
                                                            name="panCardNumber"
                                                            label="PAN"
                                                            placeholder="XXXXXX456H"
                                                            fullWidth
                                                            maxLength={10}
                                                            disabled={
                                                                !!watch(
                                                                    'panNotAvailable'
                                                                )
                                                            }
                                                            uppercaseOnly
                                                        />
                                                        <FormControlLabel
                                                            label="NOT AVAILABLE?"
                                                            control={
                                                                <SwitchStyle />
                                                            }
                                                            componentsProps={{
                                                                typography: {
                                                                    variant:
                                                                        'body2',
                                                                    fontWeight: 700,
                                                                },
                                                            }}
                                                            {...register(
                                                                'panNotAvailable'
                                                            )}
                                                            onChange={(e) => {
                                                                if (
                                                                    !watch(
                                                                        'panNotAvailable'
                                                                    )
                                                                ) {
                                                                    form.setValue(
                                                                        'panCardNumber',
                                                                        ''
                                                                    )
                                                                }
                                                                register(
                                                                    'panNotAvailable'
                                                                ).onChange(e)
                                                                form.trigger(
                                                                    'panCardNumber'
                                                                )
                                                            }}
                                                            checked={watch(
                                                                'panNotAvailable'
                                                            )}
                                                        />
                                                    </Stack>
                                                </Grid>
                                                <Grid item md={6}>
                                                    <Stack>
                                                        <PasswordInput
                                                            name="aadhaarNumber"
                                                            label="Aadhaar Number"
                                                            placeholder="XXXX XXXX 1940"
                                                            fullWidth
                                                            type="number"
                                                            maxLength={12}
                                                        />

                                                        <Stack
                                                            direction="row"
                                                            gap={2}
                                                            mt={1}
                                                            alignItems="center"
                                                        >
                                                            <InfoOutlined
                                                                fontSize="small"
                                                                className="icon-color"
                                                            />
                                                            <Typography variant="caption">
                                                                Re-confirm if
                                                                Aadhaar is
                                                                linked with
                                                                phone / email.
                                                            </Typography>
                                                        </Stack>
                                                    </Stack>
                                                </Grid>
                                                <Grid item md={12}>
                                                    <FormControlLabel
                                                        {...register(
                                                            'consentForKyc'
                                                        )}
                                                        componentsProps={{
                                                            typography: {
                                                                variant:
                                                                    'body2',
                                                                fontWeight: 700,
                                                            },
                                                        }}
                                                        checked={
                                                            !!watch(
                                                                'consentForKyc'
                                                            )
                                                        }
                                                        control={
                                                            <Checkbox className="icon-color" />
                                                        }
                                                        label="I CONSENT WEALTH-RIGHT TO FETCH MY C-KYC AND OTHER RELEVANT DATA FROM ABOVE DETAILS."
                                                    />
                                                </Grid>
                                            </Grid>
                                        ) : null}
                                        {isOtpSent ? (
                                            <Stack className="otp-container">
                                                {isDesktop ? <Divider /> : null}
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                >
                                                    <Stack gap={0.5}>
                                                        {/* flex={1} */}
                                                        <Typography variant="h6">
                                                            {'XXXXXXXX'.concat(
                                                                form
                                                                    ?.getValues(
                                                                        'aadhaarNumber'
                                                                    )
                                                                    .slice(-4)
                                                            ) ??
                                                                'aadhaar not available'}
                                                            {/* {maskString(
                                                        7
                                                    )} */}
                                                        </Typography>
                                                        <Typography
                                                            variant="body2"
                                                            fontWeight={700}
                                                        >
                                                            <Typography
                                                                variant="body2"
                                                                component="span"
                                                            >
                                                                {/* {AgentData
                                                                    ? `OTP Sent to ${maskString(
                                                                          sendOtpResponse?.mobileNumber,
                                                                          6
                                                                      )}`
                                                                    : sendOtpResponse?.mobileNumber} */}
                                                                {
                                                                    sendOtpResponse?.mobileNumber
                                                                }
                                                            </Typography>
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                                <Grid md={6} sm={12}>
                                                    <InputWrapper
                                                        error={Boolean(
                                                            otpError
                                                        )}
                                                        label="OTP"
                                                    >
                                                        <MuiOtpInput
                                                            TextFieldsProps={{
                                                                type: 'number',
                                                                error: !!otpError,
                                                            }}
                                                            autoFocus
                                                            length={6}
                                                            value={otp}
                                                            onChange={setOtp}
                                                            gap={1}
                                                        />
                                                        {otpError ? (
                                                            <FormHelperText
                                                                error={Boolean(
                                                                    otpError
                                                                )}
                                                            >
                                                                {otpError}
                                                            </FormHelperText>
                                                        ) : null}
                                                    </InputWrapper>
                                                </Grid>
                                                <LoadingButton
                                                    loading={
                                                        verifyAgentOtp.isLoading
                                                    }
                                                    onClick={requestClientData}
                                                    className="button"
                                                    variant="contained"
                                                    color="info"
                                                >
                                                    FETCH DATA
                                                </LoadingButton>
                                                {isOtpSent &&
                                                    timeRemaining > 0 && (
                                                        <Typography>
                                                            Resend available in{' '}
                                                            {timeRemaining}{' '}
                                                            seconds
                                                        </Typography>
                                                    )}
                                                {isOtpSent &&
                                                    timeRemaining === 0 && (
                                                        <LoadingButton
                                                            loading={
                                                                sendValuesForAgentKyc.isLoading
                                                            }
                                                            variant="contained"
                                                            color="info"
                                                            className="button"
                                                            onClick={
                                                                requestOtpForKyc
                                                            }
                                                        >
                                                            Resend Otp
                                                        </LoadingButton>
                                                    )}
                                            </Stack>
                                        ) : null}
                                    </Card>
                                </Stack>
                            </Grid>
                        </Grid>
                        {isOtpSent ? null : (
                            <ButtonContainer
                                sx={{
                                    justifyContent: 'end !important',
                                    px: !isMobile ? 20 : 2,
                                }}
                            >
                                <LoadingButton
                                    loading={sendValuesForAgentKyc.isLoading}
                                    type="submit"
                                    className="button"
                                    variant="contained"
                                    onClick={requestOtpForKyc}
                                    disabled={
                                        !(watch('consentForKyc') && isValid)
                                    }
                                    fullWidth={isMobile}
                                    sx={{ flex: isMobile ? 1 : 0.2 }}
                                >
                                    Send Otp
                                </LoadingButton>
                            </ButtonContainer>
                        )}
                    </>
                </FormProvider>
            )}

            {AgentData?.stagecode === 'AREJ' && <RejectedAgentDialog />}
        </Stack>
    )
}

const RejectedAgentDialog = () => {
    const theme = useTheme()
    return (
        <Dialog
            open
            PaperProps={{
                style: {
                    padding: theme.spacing(4),
                },
            }}
        >
            <Stack alignItems="center" gap={2}>
                <IconButton
                    sx={{
                        width: '64px',
                        height: '64px',
                        background: theme.palette.primary.dark,
                    }}
                    disableRipple
                >
                    <PriorityHighOutlined fontSize="large" />
                </IconButton>

                <Typography variant="h6">
                    You were rejected by your Agent Manager.
                </Typography>

                <Button
                    href="/agent-onboarding/logout"
                    sx={{ fontSize: '14px' }}
                >
                    Logout
                </Button>
            </Stack>
        </Dialog>
    )
}

const StyledKYCFormStep = styled(Stack)(({ theme }) => ({
    '.form-container': {
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        padding: theme.spacing(2),
        '.kyc-form': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(3),
            borderRadius: theme.spacing(2.5),
            padding: theme.spacing(2),
            // [theme.breakpoints.up('md')]: {
            //     display: 'grid',
            //     gridTemplateColumns: 'repeat(2, 1fr)',
            // },
        },
        '.otp-container': {
            gridColumn: '1 / 3',
            gap: theme.spacing(2),
        },

        '.button': {
            [theme.breakpoints.up('md')]: {
                alignSelf: 'flex-start',
            },
        },
        '.icon-color': {
            color: theme.palette.info.light,
        },
    },
    '.bottom-button': {
        position: 'fixed',
        bottom: 0,
        width: '100%',
    },
}))

const SwitchStyle = styled(Switch)(({ theme }) => ({
    size: 'small',
    '& .MuiSwitch-track': {
        borderRadius: 12,
        opacity: 1,
        border: `1px solid ${theme.palette.info.light}`,
        transition: theme.transitions.create(['background-color'], {
            duration: 500,
        }),
    },
    '& .Mui-checked + .MuiSwitch-track': {
        background: `${theme.palette.common.black} !important`,
        opacity: '1',
    },
    '& .MuiSwitch-thumb': {
        background: theme.palette.info.light,
    },
}))
