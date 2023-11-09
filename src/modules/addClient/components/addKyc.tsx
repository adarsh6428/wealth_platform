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
import { ButtonContainer, InputWrapper, PasswordInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useAddClientContext, useGlobalContext } from 'src/providers'
import { IKYCForm, maskString, regEx, yup } from 'src/utilities'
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
    const { documentUrl } = useAddClientContext()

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
    const { isSkippingKyc, setIsSkippingKyc } = useAddClientContext()
    const handleSkipKyc = useCallback(
        () =>
            confirmBeforeAction(() => setIsSkippingKyc(true), {
                title: 'Are you sure your client wants to skip KYC?',
                confirmText: 'Skip KYC',
            }),
        [confirmBeforeAction, setIsSkippingKyc]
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
        trigger,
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
            title: 'mr',
            aadhaarCardNumber: '888888888888',
            panCardNumber: 'ABCDE1234F',
            addresses: [
                {
                    id: '123',
                    type: 'permanent',
                    label: '',
                    addressline1: '123, Mittal Tower, C Wing, 12th Floor',
                    addressline2: 'Nariman Point',
                    addressline3: '',
                    addressline4: '',
                    addressline5: '',
                    cityname: 'Mumbai',
                    statename: 'Maharashtra',
                    pinCode: '400021',
                    isactive: true,
                    isdeleted: false,
                    deletedon: 0,
                    addedon: 0,
                    updatedon: 0,
                },
                {
                    id: '321',
                    type: 'communication',
                    label: '',
                    addressline1: '133, Mitali Tower, A Wing, 2nd Floor',
                    addressline2: 'Marinan Point',
                    addressline3: '',
                    addressline4: '',
                    addressline5: '',
                    cityname: 'Mumbai',
                    statename: 'Maharashtra',
                    pinCode: '400021',
                    isactive: true,
                    isdeleted: false,
                    deletedon: 0,
                    addedon: 0,
                    updatedon: 0,
                },
            ],
            emailId: 'kev@za.ls',
            firstName: 'Kevin',
            lastName: 'Zals',
            middleName: '',
            mobileNo: 9650674431,
            fullName: 'Kevin Zals',
            permanentCommonAddressSame: false,
            dob: new Date('1999-07-02T00:00:00.000Z'),
            gender: 'M',
            docs: [
                {
                    id: '12333212',
                    type: 'aadhaar',
                    subtype: 'front',
                    isactive: true,
                    isdeleted: false,
                    deletedOn: 0,
                    addedon: 0,
                    updatedon: 0,
                    metadata: {
                        additionalProp1: 'm1',
                        additionalProp2: 'm2',
                        additionalProp3: 'm3',
                    },
                    artifacts: [
                        {
                            id: '12333212',
                            path: 'https://i.imgur.com/fiy400x.png',
                            label: 'aadhaar',
                            isOcrchecked: false,
                            isdeleted: false,
                            deletedon: 0,
                            addedon: 1,
                        },
                        {
                            id: 'acac3212',
                            path: 'https://i.imgur.com/xA9xZKF.jpeg',
                            label: 'pan-card',
                            isOcrchecked: false,
                            isdeleted: false,
                            deletedon: 0,
                            addedon: 1,
                        },
                    ],
                },
            ],
        })
    }, [otp, setClientData])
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
                                                name="panNumber"
                                                label="PAN"
                                                placeholder="DCFRXXXXXX"
                                                fullWidth
                                                maxLength={10}
                                                disabled={
                                                    !!watch('panNotAvailable')
                                                }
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
                                                    register(
                                                        'panNotAvailable'
                                                    ).onChange(e)
                                                    trigger('panNumber')
                                                }}
                                            />
                                        </Stack>
                                        <Stack gap={2}>
                                            <PasswordInput
                                                name="aadhaarNumber"
                                                label="Aadhaar Number"
                                                placeholder="8888 8888 XXXX"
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
                                                        OTP Sent to{' '}
                                                    </Typography>
                                                    {maskString(
                                                        sendOtpResponse.phoneNumber,
                                                        6
                                                    )}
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
                                            onClick={handleOtpSubmit}
                                            className="button"
                                            variant="contained"
                                            color="info"
                                        >
                                            FETCH DATA
                                        </Button>
                                    </Stack>
                                ) : null}
                            </Card>
                        </Stack>
                        {isOtpSent ? null : watch('consentForKyc') &&
                          isValid ? (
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
