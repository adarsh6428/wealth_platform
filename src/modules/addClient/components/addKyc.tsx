import { BorderColorOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Button,
    Checkbox,
    Divider,
    FormControlLabel,
    FormHelperText,
    Grid,
    IconButton,
    Stack,
    Switch,
    Typography,
    alpha,
    styled,
    useTheme,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useCallback, useEffect } from 'react'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer, InputWrapper, PasswordInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useOverrideFlutterBack } from 'src/hooks/useOverrideFlutterBack'
import {
    EAddClientSteps,
    useAddClientContext,
    useGlobalContext,
} from 'src/providers'
import { maskString } from 'src/utilities'
import { useCustomerStore } from '../hooks'
import { useAddKyc } from '../hooks/useAddKyc'
import { PersonalDetails } from './personalDetails'

export function AddKyc() {
    const {
        clientData,
        setForwardAction,
        setActiveStep,
        setIsStepperNextDisable,
    } = useAddClientContext()

    useEffect(() => {
        if (!clientData) return setIsStepperNextDisable(true)
        setForwardAction({
            callback: () => setActiveStep(EAddClientSteps.personalDetails),
        })
        return () => {
            setForwardAction({ callback: () => {} })
        }
    }, [clientData, setActiveStep, setForwardAction, setIsStepperNextDisable])

    return (
        <StyledKYCFormStep>
            <Typography
                padding="16px 0px 0px 16px"
                variant="h5"
                fontWeight={800}
            >
                Let&apos;s start with the most essential details first!
            </Typography>
            <KYCForm />
        </StyledKYCFormStep>
    )
}

const PanNotAvailableForm = () => (
    <Stack
        p={2}
        direction="row"
        justifyContent="space-between"
        borderRadius={3}
        bgcolor="primary.dark"
    >
        <Stack direction="column" gap={1}>
            <Typography variant="h6">Form 60 to be uploaded later.</Typography>
            {/* <Typography variant="body2" fontSize={11}>
                Can be done now or later too.
            </Typography> */}
        </Stack>
        {/* <Box
            sx={{ rotate: '180deg' }}
            component="img"
            src="assets/icons/download.svg"
        /> */}
    </Stack>
)

const KYCForm = () => {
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
        timeRemaining,
        verifyOtp,
        sendValuesForKyc,
    } = useAddKyc()

    const { confirmBeforeAction } = useGlobalContext()
    const { isDesktop } = useViewPort()
    const { isSkippingKyc, setActiveStep, setClientData, reset } =
        useAddClientContext()
    const { setCustomerId } = useCustomerStore()

    const handleSkipKyc = useCallback(() => {
        confirmBeforeAction(
            () => {
                setCustomerId(null)
                setClientData(null)
                setActiveStep(EAddClientSteps.personalDetails, {
                    isSkip: 'true',
                })
            },
            {
                title: 'Are you sure your client wants to skip KYC?',
                confirmText: 'Skip KYC',
                resetGoBack: !isSkippingKyc && !isOtpSent ? reset : undefined,
            }
        )
    }, [
        confirmBeforeAction,
        isOtpSent,
        isSkippingKyc,
        reset,
        setActiveStep,
        setClientData,
        setCustomerId,
    ])
    const theme = useTheme()

    useOverrideFlutterBack({
        onBack: reset,
        shouldOverride: !isSkippingKyc && !isOtpSent,
    })

    return (
        <Stack height="100%">
            {isSkippingKyc ? (
                <PersonalDetails />
            ) : (
                <FormProvider {...form}>
                    <Stack width="100%" minHeight="90dvh">
                        <Stack
                            className="form-container"
                            component="form"
                            onSubmit={requestOtpForKyc}
                        >
                            <Stack
                                bgcolor={theme.palette.background.paper}
                                p={2}
                                borderRadius={4}
                                gap={3}
                            >
                                {!isOtpSent || isDesktop ? (
                                    <>
                                        <Stack>
                                            <PasswordInput
                                                name="panCardNumber"
                                                label="PAN"
                                                placeholder="Enter PAN"
                                                fullWidth
                                                maxLength={10}
                                                disabled={
                                                    !!watch('panNotAvailable')
                                                }
                                                uppercaseOnly
                                                inputType="PAN"
                                            />
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                pt={1.5}
                                                alignItems="center"
                                            >
                                                <Typography variant="body1">
                                                    PAN not issued?
                                                </Typography>
                                                <FormControlLabel
                                                    label=""
                                                    control={<Switch />}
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
                                        </Stack>
                                        {watch('panNotAvailable') && (
                                            <PanNotAvailableForm />
                                        )}
                                        <Divider />
                                        <Stack>
                                            <PasswordInput
                                                name="aadhaarNumber"
                                                label="Aadhaar Number"
                                                placeholder="Enter Aadhaar Number"
                                                fullWidth
                                                type="number"
                                                maxLength={12}
                                            />

                                            <Typography
                                                variant="body1"
                                                fontSize={11}
                                                color={alpha(
                                                    theme.palette.common.white,
                                                    0.5
                                                )}
                                            >
                                                OTP will be sent to the
                                                registered phone number on the
                                                above aadhaar number.
                                            </Typography>
                                        </Stack>
                                        <FormControlLabel
                                            {...register('consentForKyc')}
                                            checked={!!watch('consentForKyc')}
                                            control={<Checkbox />}
                                            label={
                                                <Stack direction="column">
                                                    <Typography variant="h6">
                                                        Perform KYC
                                                    </Typography>
                                                    <Typography
                                                        variant="body2"
                                                        color={alpha(
                                                            theme.palette.common
                                                                .white,
                                                            0.5
                                                        )}
                                                    >
                                                        My client consents
                                                        WealthRight to fetch
                                                        their data from above
                                                        provided details.
                                                    </Typography>
                                                </Stack>
                                            }
                                        />
                                    </>
                                ) : null}
                                {isOtpSent ? (
                                    <Stack className="otp-container">
                                        {isDesktop ? <Divider /> : null}
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                        >
                                            <Stack gap={0.5}>
                                                <Typography variant="h6">
                                                    {'XXXXXXXX'.concat(
                                                        form
                                                            ?.getValues(
                                                                'aadhaarNumber'
                                                            )
                                                            .slice(-4)
                                                    ) ??
                                                        'aadhaar not available'}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    fontWeight={700}
                                                >
                                                    <Typography
                                                        variant="body2"
                                                        component="span"
                                                    >
                                                        {isSkippingKyc
                                                            ? `OTP Sent to ${maskString(
                                                                  sendOtpResponse?.mobileNumber,
                                                                  6
                                                              )}`
                                                            : sendOtpResponse?.mobileNumber}
                                                    </Typography>
                                                </Typography>
                                            </Stack>
                                            <IconButton href="/..">
                                                <BorderColorOutlined
                                                    sx={{
                                                        color: 'white',
                                                    }}
                                                />
                                            </IconButton>
                                        </Stack>
                                        <Grid md={5} sm={12}>
                                            <InputWrapper
                                                error={Boolean(otpError)}
                                                label="OTP"
                                            >
                                                <MuiOtpInput
                                                    TextFieldsProps={{
                                                        type: 'number',
                                                        error: !!otpError,
                                                    }}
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
                                            loading={verifyOtp.isLoading}
                                            onClick={requestClientData}
                                            className="button"
                                            variant="contained"
                                            color="info"
                                            disabled={otp.length !== 6}
                                        >
                                            FETCH DATA
                                        </LoadingButton>
                                        {timeRemaining !== 0 && (
                                            <Typography textAlign="center">
                                                {`Resend available in ${timeRemaining} seconds`}
                                            </Typography>
                                        )}
                                        {isOtpSent && timeRemaining === 0 && (
                                            <Button
                                                variant="contained"
                                                color="info"
                                                className="button"
                                                onClick={requestOtpForKyc}
                                            >
                                                Resend Otp
                                            </Button>
                                        )}
                                    </Stack>
                                ) : null}
                            </Stack>
                        </Stack>
                        {isOtpSent ? null : (
                            <ButtonContainer>
                                {watch('consentForKyc') && isValid ? (
                                    <ButtonContainer>
                                        <LoadingButton
                                            type="submit"
                                            className="button"
                                            variant="contained"
                                            onClick={requestOtpForKyc}
                                            fullWidth
                                            loading={sendValuesForKyc.isLoading}
                                        >
                                            Send Otp & fetch details
                                        </LoadingButton>
                                    </ButtonContainer>
                                ) : (
                                    // </ButtonContainer>
                                    // <ButtonContainer>
                                    <Button
                                        className="button"
                                        variant="contained"
                                        onClick={handleSkipKyc}
                                        fullWidth
                                    >
                                        Skip Kyc & Enter Data Manually
                                    </Button>
                                )}
                            </ButtonContainer>
                        )}
                    </Stack>
                </FormProvider>
            )}
        </Stack>
    )
}

const StyledKYCFormStep = styled(Stack)(({ theme }) => ({
    '.form-container': {
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        padding: theme.spacing(2),
        paddingBottom: theme.spacing(9),
        '.otp-container': {
            gridColumn: '1 / 3',
            gap: theme.spacing(2),
        },

        '.button': {
            [theme.breakpoints.up('md')]: {
                alignSelf: 'flex-start',
            },
        },
    },
    '.bottom-button': {
        position: 'fixed',
        bottom: 0,
        width: '100%',
        [theme.breakpoints.up('md')]: {
            width: 'auto',
        },
        '.button': {
            fontSize: '0.875rem',
        },
    },
}))
