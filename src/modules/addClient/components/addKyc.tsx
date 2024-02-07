import { BorderColorOutlined, InfoOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    FormHelperText,
    Grid,
    IconButton,
    Stack,
    Switch,
    Typography,
    styled,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useCallback } from 'react'
import { FormProvider } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { ButtonContainer, InputWrapper, PasswordInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useAddClientContext, useGlobalContext } from 'src/providers'
import { maskString } from 'src/utilities'
import { useAddKyc } from '../hooks/useAddKyc'
import { KycSummaryDetails } from './kycSummaryDetails'

export function AddKyc() {
    const { clientData } = useAddClientContext()

    return (
        <StyledKYCFormStep>
            {!clientData ? (
                <>
                    <Grid container spacing={2}>
                        <Grid item md={7}>
                            <Typography
                                padding="16px 0px 0px 16px"
                                className="dialog-label"
                                variant="h5"
                            >
                                Let&apos;s take PAN and Aadhaar first for
                                quicker personalisation.
                            </Typography>
                        </Grid>
                    </Grid>
                    <KYCForm />
                </>
            ) : (
                <KycSummaryDetails />
            )}
        </StyledKYCFormStep>
    )
}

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
    } = useAddKyc()

    const { confirmBeforeAction } = useGlobalContext()
    const { isDesktop } = useViewPort()
    const { isSkippingKyc } = useAddClientContext()
    const [searchParam, setSearchParams] = useSearchParams()

    const handleSkipKyc = useCallback(() => {
        confirmBeforeAction(
            () => {
                searchParam.set('isSkip', 'true')
                setSearchParams(searchParam)
            },
            {
                title: 'Are you sure your client wants to skip KYC?',
                confirmText: 'Skip KYC',
            }
        )
    }, [confirmBeforeAction, searchParam, setSearchParams])

    return (
        <Stack height="100%">
            {isSkippingKyc ? (
                <KycSummaryDetails />
            ) : (
                <FormProvider {...form}>
                    <>
                        <Grid container spacing={2}>
                            <Grid item md={7}>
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
                                                            maxLength={12}
                                                            disabled={
                                                                !!watch(
                                                                    'panNotAvailable'
                                                                )
                                                            }
                                                            uppercaseOnly
                                                        />
                                                        <FormControlLabel
                                                            label="NOT AVAILABLE?"
                                                            control={<Switch />}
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
                                                            alignItems="center"
                                                        >
                                                            <InfoOutlined fontSize="small" />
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
                                                        control={<Checkbox />}
                                                        label="I CONSENT SUMMIT-ADVISORS TO FETCH MY DATA FROM GIVEN DETAILS"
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
                                                        verifyOtp.isLoading
                                                    }
                                                    onClick={requestClientData}
                                                    className="button"
                                                    variant="contained"
                                                    color="info"
                                                >
                                                    FETCH DATA
                                                </LoadingButton>
                                                {timeRemaining !== 0 && (
                                                    <Typography textAlign="center">
                                                        {`Resend available in ${timeRemaining} seconds`}
                                                    </Typography>
                                                )}
                                                {isOtpSent &&
                                                    timeRemaining === 0 && (
                                                        <Button
                                                            variant="contained"
                                                            color="info"
                                                            className="button"
                                                            onClick={
                                                                requestOtpForKyc
                                                            }
                                                        >
                                                            Resend Otp
                                                        </Button>
                                                    )}
                                            </Stack>
                                        ) : null}
                                    </Card>
                                </Stack>
                            </Grid>
                        </Grid>
                        {isOtpSent ? null : (
                            <Box component="div" className="bottom-button">
                                {watch('consentForKyc') && isValid ? (
                                    <ButtonContainer>
                                        <Button
                                            type="submit"
                                            className="button"
                                            variant="contained"
                                            onClick={requestOtpForKyc}
                                            fullWidth
                                            // sx={{ flex: { xs: 1, md: 'none' } }}
                                        >
                                            Send Otp
                                        </Button>
                                    </ButtonContainer>
                                ) : (
                                    <ButtonContainer>
                                        <Button
                                            className="button"
                                            variant="contained"
                                            onClick={handleSkipKyc}
                                            fullWidth
                                            // sx={{
                                            //     flex: { xs: 1, md: 'none' },
                                            // }}
                                        >
                                            Skip Kyc
                                        </Button>
                                    </ButtonContainer>
                                )}
                            </Box>
                        )}
                    </>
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
    },
    '.bottom-button': {
        position: 'fixed',
        bottom: 0,
        width: '100%',
    },
}))
