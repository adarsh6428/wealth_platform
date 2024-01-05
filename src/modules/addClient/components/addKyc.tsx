import { BorderColorOutlined, InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    FormHelperText,
    IconButton,
    Stack,
    Switch,
    Typography,
    styled,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useCallback, useEffect, useState } from 'react'
import { FormProvider } from 'react-hook-form'
import { ButtonContainer, InputWrapper, PasswordInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    IClientInfo,
    useAddClientContext,
    useGlobalContext,
} from 'src/providers'
import { maskString } from 'src/utilities'
import { useAddKyc } from '../hooks/useAddKyc'
import { KycSummaryDetails } from './kycSummaryDetails'

export function AddKyc() {
    const { clientData } = useAddClientContext()

    return (
        <StyledKYCFormStep>
            {!clientData ? (
                <>
                    <Typography
                        padding="16px 0px 0px 16px"
                        className="dialog-label"
                        variant="h5"
                    >
                        Let&apos;s take PAN and Aadhaar first for quicker
                        personalisation.
                    </Typography>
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
    } = useAddKyc()

    const { confirmBeforeAction } = useGlobalContext()
    const { isDesktop } = useViewPort()
    const { isSkippingKyc, setIsSkippingKyc, setClientData } =
        useAddClientContext()
    const [timeRemaining, setTimeRemaining] = useState(30)

    const handleSkipKyc = useCallback(() => {
        confirmBeforeAction(
            () => {
                setIsSkippingKyc(true)
                setClientData({} as IClientInfo)
            },
            {
                title: 'Are you sure your client wants to skip KYC?',
                confirmText: 'Skip KYC',
            }
        )
    }, [confirmBeforeAction, setClientData, setIsSkippingKyc])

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
            {isSkippingKyc ? (
                <KycSummaryDetails />
            ) : (
                <FormProvider {...form}>
                    <>
                        <Stack
                            className="form-container"
                            component="form"
                            onSubmit={requestOtpForKyc}
                        >
                            <Card className="kyc-form">
                                {!isOtpSent || isDesktop ? (
                                    <>
                                        <Stack>
                                            <PasswordInput
                                                name="panCardNumber"
                                                label="PAN"
                                                placeholder="XXXXXX456H"
                                                fullWidth
                                                maxLength={10}
                                                disabled={
                                                    !!watch('panNotAvailable')
                                                }
                                                uppercaseOnly
                                            />
                                            <FormControlLabel
                                                label="NOT AVAILABLE?"
                                                control={<Switch />}
                                                componentsProps={{
                                                    typography: {
                                                        variant: 'body2',
                                                        fontWeight: 700,
                                                    },
                                                }}
                                                {...register('panNotAvailable')}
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
                                        <Stack gap={2}>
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
                                                    Re-confirm if Aadhaar is
                                                    linked with phone / email.
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                        <FormControlLabel
                                            {...register('consentForKyc')}
                                            componentsProps={{
                                                typography: {
                                                    variant: 'body2',
                                                    fontWeight: 700,
                                                },
                                            }}
                                            checked={!!watch('consentForKyc')}
                                            control={<Checkbox />}
                                            label="I CONSENT SUMMIT-ADVISORS TO FETCH MY DATA FROM GIVEN DETAILS"
                                        />
                                    </>
                                ) : null}
                                {isOtpSent ? (
                                    <Stack className="otp-container">
                                        {isDesktop ? <Divider /> : null}
                                        <Stack direction="row">
                                            <Stack flex={1} gap={0.5}>
                                                <Typography variant="h6">
                                                    {form?.getValues(
                                                        'aadhaarNumber'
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
                                                    sx={{ color: 'white' }}
                                                />
                                            </IconButton>
                                        </Stack>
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
                                                    error={Boolean(otpError)}
                                                >
                                                    {otpError}
                                                </FormHelperText>
                                            ) : null}
                                        </InputWrapper>
                                        <Button
                                            onClick={requestClientData}
                                            className="button"
                                            variant="contained"
                                            color="info"
                                        >
                                            FETCH DATA
                                        </Button>
                                        {isOtpSent && (
                                            <Typography>
                                                Resend available in{' '}
                                                {timeRemaining} seconds
                                            </Typography>
                                        )}
                                        {isOtpSent && timeRemaining === 0 && (
                                            <Button
                                                variant="contained"
                                                color="info"
                                                onClick={requestOtpForKyc}
                                            >
                                                Resend Otp
                                            </Button>
                                        )}
                                    </Stack>
                                ) : null}
                            </Card>
                        </Stack>
                        {isOtpSent ? null : (
                            <Box>
                                {watch('consentForKyc') && isValid ? (
                                    <ButtonContainer>
                                        <Button
                                            type="submit"
                                            className="button"
                                            variant="contained"
                                            onClick={requestOtpForKyc}
                                            sx={{ flex: { xs: 1, md: 'none' } }}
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
                                            sx={{
                                                flex: { xs: 1, md: 'none' },
                                            }}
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
    flex: 1,
    '.form-container': {
        flex: 1,
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        padding: theme.spacing(2),
        '.kyc-form': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(3),
            borderRadius: theme.spacing(2.5),
            padding: theme.spacing(2),
            [theme.breakpoints.up('md')]: {
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
            },
        },
        '.otp-container': {
            gridColumn: '1 / 3',
            gap: theme.spacing(2),
        },

        '.button': {
            [theme.breakpoints.up('md')]: {
                alignSelf: 'flex-end',
            },
        },
    },
}))
