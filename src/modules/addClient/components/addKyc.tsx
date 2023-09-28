import { yupResolver } from '@hookform/resolvers/yup'
import { BorderColorOutlined, InfoOutlined } from '@mui/icons-material'
import {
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
import { useCallback, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { InputWrapper, PasswordInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    EAddClientSteps,
    useAddClientContext,
    useGlobalContext,
} from 'src/providers'
import { IKYCForm, maskString, regEx, yup } from 'src/utilities'
import { KycSummaryDetails } from './kycSummaryDetails'

export function AddKyc() {
    const { clientData } = useAddClientContext()
    return (
        <StyledKYCFormStep>
            {!clientData ? (
                <>
                    <Typography className="dialog-label" variant="h5">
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
    const { setActiveStep, setClientData } = useAddClientContext()
    const { confirmBeforeAction } = useGlobalContext()
    const { isDesktop } = useViewPort()
    const [searchParam, setSearchParam] = useSearchParams()
    const [otp, setOtp] = useState('')
    const [otpError, setOtpError] = useState('')
    const [sendOtpResponse, setSendOtpResponse] = useState<{
        phoneNumber: string
        aadhaarNumber: string
    }>()
    const isOtpSent = searchParam.get('otpSent') && sendOtpResponse?.phoneNumber

    const handleSkipKyc = useCallback(
        () =>
            confirmBeforeAction(
                () => {
                    setActiveStep(EAddClientSteps.addDetail)
                },
                {
                    title: 'Are you sure your client wants to skip KYC?',
                    confirmText: 'Skip KYC',
                }
            ),
        [confirmBeforeAction, setActiveStep]
    )

    const form = useForm<IKYCForm>({
        defaultValues: {
            panNumber: '',
            aadhaarNumber: '',
            consentForKyc: false,
            panNotAvailable: false,
        },
        mode: 'all',
        resolver: yupResolver(
            yup.object().shape({
                panNumber: yup
                    .string()
                    .when('panNotAvailable', ([panNotAvailable], schema) =>
                        panNotAvailable
                            ? schema.notRequired()
                            : schema
                                  .required('PAN is required')
                                  .matches(regEx.pan, 'Enter valid PAN Number')
                    ),
                aadhaarNumber: yup
                    .string()
                    .required('Aadhaar is required')
                    .matches(regEx.aadhaar, 'Enter valid Aadhaar Number'),
                consentForKyc: yup.boolean().required('Consent is required'),
                panNotAvailable: yup.boolean().required(),
            })
        ),
    })
    const {
        register,
        handleSubmit,
        watch,
        formState: { isValid },
    } = form

    const requestOtpForKyc = handleSubmit(({ aadhaarNumber }) => {
        // api call to send otp
        const newSearchParams = new URLSearchParams(searchParam)
        newSearchParams.set('otpSent', 'true')
        setSearchParam(newSearchParams)
        setSendOtpResponse({
            phoneNumber: '9650674431',
            aadhaarNumber,
        })
    })

    const handleOtpSubmit = useCallback(() => {
        if (otp.length !== 6) {
            setOtpError('Enter valid otp')
            return
        }
        // api call to verify otp
        if (otp !== '123456') {
            setOtpError('Invalid otp')
            return
        }
        setClientData({
            aadhaarNo: '123456789012',
            panNo: 'ABCDE1234F',
            addresses: [],
            docs: [],
            emailId: 'kev@za.ls',
            firstName: 'Kevin',
            lastName: 'Zals',
            middleName: '',
            mobileNo: 9650674431,
            fullName: 'Kevin Zals',
            PermanentCommAddressSame: true,
            dateOfBirth: new Date('1999-07-02T00:00:00.000Z'),
            gender: 'M',
            x,
        })
    }, [otp, setClientData])
    return (
        <FormProvider {...form}>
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
                                    name="panNumber"
                                    label="PAN"
                                    placeholder="DCFRXXXXXX"
                                    fullWidth
                                />
                                <FormControlLabel
                                    label="NOT AVAILABLE?"
                                    control={<Switch />}
                                    {...register('panNotAvailable')}
                                />
                            </Stack>
                            <Stack gap={2}>
                                <PasswordInput
                                    name="aadhaarNumber"
                                    label="Aadhar Number"
                                    placeholder="88888888XXXXXXXX"
                                    fullWidth
                                />

                                <Stack
                                    direction="row"
                                    gap={2}
                                    alignItems="center"
                                >
                                    <InfoOutlined fontSize="small" />
                                    <Typography variant="caption">
                                        Re-confirm if Aadhaar is linked with
                                        phone / email.
                                    </Typography>
                                </Stack>
                            </Stack>
                            <FormControlLabel
                                {...register('consentForKyc')}
                                componentsProps={{
                                    typography: {
                                        variant: 'caption',
                                    },
                                }}
                                control={<Checkbox />}
                                label="I CONSENT SUMMIT-ADVISORS TO FETCH MY DATA FROM GIVEN DETAILS"
                            />
                        </>
                    ) : null}
                    {isOtpSent ? (
                        <Stack className="otp-container">
                            {isDesktop ? <Divider /> : null}
                            <Stack direction="row">
                                <Stack flex={1} gap={1}>
                                    <Typography variant="h6">
                                        {maskString(
                                            sendOtpResponse.aadhaarNumber,
                                            7
                                        )}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                    >
                                        <Typography
                                            variant="body2"
                                            component="span"
                                        >
                                            Otp Sent to{' '}
                                        </Typography>
                                        {maskString(
                                            sendOtpResponse.phoneNumber,
                                            6
                                        )}
                                    </Typography>
                                </Stack>
                                <IconButton>
                                    <BorderColorOutlined
                                        sx={{ color: 'white' }}
                                    />
                                </IconButton>
                            </Stack>
                            <InputWrapper error={Boolean(otpError)} label="OTP">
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
                                    <FormHelperText error={Boolean(otpError)}>
                                        {otpError}
                                    </FormHelperText>
                                ) : null}
                            </InputWrapper>
                            <Button
                                onClick={handleOtpSubmit}
                                color="info"
                                className="button"
                                variant="contained"
                            >
                                FETCH DATA
                            </Button>
                        </Stack>
                    ) : null}
                </Card>
                {isOtpSent ? null : watch('consentForKyc') && isValid ? (
                    <Button
                        type="submit"
                        className="button"
                        variant="contained"
                    >
                        Send Otp
                    </Button>
                ) : (
                    <Button
                        className="button"
                        variant="contained"
                        onClick={handleSkipKyc}
                    >
                        Skip Kyc
                    </Button>
                )}
            </Stack>
        </FormProvider>
    )
}

const StyledKYCFormStep = styled(Stack)(({ theme }) => ({
    flex: 1,
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    '.form-container': {
        flex: 1,
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        '.kyc-form': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(2),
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
