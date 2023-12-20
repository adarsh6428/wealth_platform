import { yupResolver } from '@hookform/resolvers/yup'
import { BorderColorOutlined, InfoOutlined } from '@mui/icons-material'
import OpenInFullOutlinedIcon from '@mui/icons-material/OpenInFullOutlined'
import TaskAltIcon from '@mui/icons-material/TaskAlt'
import {
    Box,
    Button,
    Checkbox,
    Container,
    Divider,
    FormControlLabel,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Stack,
    Switch,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { InputWrapper, PasswordInput } from 'src/components'
import { useViewPort } from 'src/hooks'
import { OnboardingAgentSteps, useOnboardingAgentContext } from 'src/providers'
import { regEx, yup } from 'src/utilities'

export const AddAgentKyc = () => {
    const theme = useTheme()

    const { isDesktop } = useViewPort()
    const [isOtpSent, setIsOtpSent] = useState<boolean>(false)
    const [otp, setOtp] = useState('')
    const [showNextStep, setShowNextStep] = useState<boolean>(false)
    const [isKycFetched, setIsKycFetched] = useState<boolean>(false)
    const [searchParams, setSearchParams] = useSearchParams()
    const { setActiveStep } = useOnboardingAgentContext()

    const form = useForm({
        defaultValues: {
            panCardNumber: '',
            aadhaarNumber: '',
            consentForKyc: false,
            panNotAvailable: false,
        },
        resolver: yupResolver(
            yup.object().shape({
                panCardNumber: yup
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

    const onFormSubmit = () => {
        updateURLParams('isOTPSent', 'true')
        setIsOtpSent(true)
    }

    const updateURLParams = (key: string, value: string) => {
        searchParams.set(key, value)
        setSearchParams(searchParams)
    }

    useEffect(() => {
        if (otp.length === 6) {
            setShowNextStep(true)
        } else {
            setShowNextStep(false)
        }

        if (searchParams.get('kycFetched') === 'true') {
            setIsKycFetched(true)
        } else if (searchParams.get('isOTPSent') === 'true') {
            setIsOtpSent(true)
        }
    }, [otp, searchParams])

    return (
        <AddAgentKycStyles>
            <FormProvider {...form}>
                <Box sx={{ maxWidth: '800px', padding: '40px' }}>
                    <Typography className="kyc-title">
                        Let&apos;s do your KYC first..
                    </Typography>

                    {isKycFetched ? (
                        <Box>
                            <Stack className="success-header">
                                <IconButton className="success-fetch-tick">
                                    <TaskAltIcon />
                                </IconButton>
                                <Typography variant="h4">
                                    Data fetched successfully!
                                </Typography>
                            </Stack>

                            <Box className="kyc-credentials-container">
                                <Typography>KYC Credentials</Typography>
                                <Box className="kyc-credentials-box">
                                    <PasswordInput
                                        name="panCardNumber"
                                        label="PAN"
                                        placeholder="XXXXXX456H"
                                        fullWidth
                                        maxLength={10}
                                        disabled
                                        uppercaseOnly
                                        className="white-text"
                                    />
                                    <PasswordInput
                                        name="aadhaarNumber"
                                        label="Aadhaar Number"
                                        placeholder="XXXX XXXX 1940"
                                        fullWidth
                                        type="number"
                                        maxLength={12}
                                        disabled
                                        className="white-text"
                                    />
                                </Box>
                            </Box>

                            <Box className="kyc-details-container">
                                <Box>
                                    <Typography className="kyc-details-title">
                                        Details
                                    </Typography>
                                    <Box className="kyc-details">
                                        <Typography className="light-text">
                                            Full Name
                                        </Typography>
                                        <Typography className="text-details">
                                            Rohan Vikram Sharma
                                        </Typography>
                                        <Typography className="light-text">
                                            Date of Birth
                                        </Typography>
                                        <Typography className="text-details">
                                            16/01/1992
                                        </Typography>
                                        <Typography className="light-text">
                                            Gender
                                        </Typography>
                                        <Typography className="text-details">
                                            Male
                                        </Typography>
                                        <Typography className="light-text">
                                            Address
                                        </Typography>
                                        <Typography className="text-details">
                                            123, Mittal Tower, C Wing, 12th
                                            Floor Nariman Point, Mumbai,
                                            Maharashtra 400 021.
                                        </Typography>
                                    </Box>
                                </Box>
                                <Box>
                                    <Typography className="kyc-details-title">
                                        Documents
                                    </Typography>
                                    <Box
                                        sx={{ padding: '0 !important' }}
                                        className="kyc-details"
                                    >
                                        <List>
                                            <ListItem
                                                secondaryAction={
                                                    <IconButton
                                                        edge="end"
                                                        aria-label="Aadhaar Card"
                                                    >
                                                        <OpenInFullOutlinedIcon />
                                                    </IconButton>
                                                }
                                            >
                                                <ListItemText primary="Aadhar Card" />
                                            </ListItem>
                                            <Divider variant="middle" />
                                            <ListItem
                                                secondaryAction={
                                                    <IconButton
                                                        edge="end"
                                                        aria-label="Voting Card"
                                                    >
                                                        <OpenInFullOutlinedIcon />
                                                    </IconButton>
                                                }
                                            >
                                                <ListItemText primary="Voting Card" />
                                            </ListItem>
                                            <Divider variant="middle" />
                                            <ListItem
                                                secondaryAction={
                                                    <IconButton
                                                        edge="end"
                                                        aria-label="PAN Card"
                                                    >
                                                        <OpenInFullOutlinedIcon />
                                                    </IconButton>
                                                }
                                            >
                                                <ListItemText primary="PAN Card" />
                                            </ListItem>
                                        </List>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    ) : (
                        <Stack
                            className="form-container"
                            onSubmit={handleSubmit(onFormSubmit)}
                            component="form"
                        >
                            <Box className={isOtpSent ? 'blur-content' : ''}>
                                <Box className="kyc-form">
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
                                            control={<Switch color="info" />}
                                            componentsProps={{
                                                typography: {
                                                    variant: 'body2',
                                                    fontWeight: 700,
                                                },
                                            }}
                                            {...register('panNotAvailable')}
                                            onChange={(e) => {
                                                if (!watch('panNotAvailable')) {
                                                    form.setValue(
                                                        'panCardNumber',
                                                        ''
                                                    )
                                                }
                                                register(
                                                    'panNotAvailable'
                                                ).onChange(e)
                                                form.trigger('panCardNumber')
                                            }}
                                            checked={watch('panNotAvailable')}
                                        />
                                    </Stack>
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
                                            gap={1}
                                            mt={1}
                                            alignItems="center"
                                        >
                                            <InfoOutlined
                                                color="info"
                                                fontSize="small"
                                            />
                                            <Typography variant="caption">
                                                Re-confirm if Aadhaar is linked
                                                with phone / email.
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                </Box>
                                <FormControlLabel
                                    {...register('consentForKyc')}
                                    componentsProps={{
                                        typography: {
                                            variant: 'body2',
                                            fontWeight: 700,
                                        },
                                    }}
                                    sx={{
                                        marginTop: '24px',
                                        '& .MuiButtonBase-root': {
                                            color: theme.palette.info.main,
                                        },
                                    }}
                                    checked={!!watch('consentForKyc')}
                                    control={<Checkbox />}
                                    label="I CONSENT SUMMIT-ADVISORS TO FETCH MY DATA FROM GIVEN DETAILS"
                                />

                                <Box>
                                    <Button
                                        type="submit"
                                        className="send-otp-button"
                                        variant="contained"
                                        disabled={
                                            !(watch('consentForKyc') && isValid)
                                        }
                                        onClick={handleSubmit(onFormSubmit)}
                                        sx={{
                                            flex: { xs: 1, md: 'none' },
                                            marginTop: '24px',
                                        }}
                                    >
                                        Send Otp
                                    </Button>
                                </Box>
                            </Box>

                            {isOtpSent ? (
                                <Stack className="otp-container">
                                    {isDesktop ? <Divider /> : null}
                                    <Stack direction="row">
                                        <Stack flex={1} gap={0.5}>
                                            <Typography variant="h6">
                                                {form?.getValues(
                                                    'aadhaarNumber'
                                                ) ?? 'aadhaar not available'}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                fontWeight={700}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    component="span"
                                                >
                                                    OTP Sent to XXXXX X1234
                                                </Typography>
                                            </Typography>
                                        </Stack>
                                        <IconButton
                                            onClick={() => setIsOtpSent(false)}
                                        >
                                            <BorderColorOutlined
                                                sx={{ color: 'white' }}
                                            />
                                        </IconButton>
                                    </Stack>
                                    <Box maxWidth={350}>
                                        <InputWrapper label="OTP">
                                            <MuiOtpInput
                                                TextFieldsProps={{
                                                    type: 'number',
                                                }}
                                                length={6}
                                                value={otp}
                                                onChange={setOtp}
                                                gap={1}
                                            />
                                        </InputWrapper>
                                    </Box>
                                    <Button
                                        className={`send-otp-button ${
                                            showNextStep ? '' : 'blur-content'
                                        }`}
                                        variant="contained"
                                        onClick={() => {
                                            updateURLParams(
                                                'kycFetched',
                                                'true'
                                            )
                                            setIsKycFetched(true)
                                        }}
                                    >
                                        FETCH DETAILS
                                    </Button>
                                </Stack>
                            ) : null}
                        </Stack>
                    )}
                </Box>
                <Box
                    sx={{
                        backgroundColor: 'common.black',
                        position: 'fixed',
                        bottom: 0,
                        left: isDesktop ? '430px' : 0,
                        right: 0,
                        padding: '16px 0',
                    }}
                >
                    <Container
                        sx={{
                            display: 'flex',
                            flexDirection: 'row-reverse',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Button
                            className={`send-otp-button ${
                                isKycFetched ? '' : 'blur-content'
                            }`}
                            sx={{ alignSelf: 'flex-end' }}
                            variant="contained"
                            onClick={() =>
                                setActiveStep(OnboardingAgentSteps.bankAccount)
                            }
                        >
                            Next Step
                        </Button>
                        {isKycFetched && (
                            <Button variant="text">Continue Later</Button>
                        )}
                    </Container>
                </Box>
            </FormProvider>
        </AddAgentKycStyles>
    )
}

const AddAgentKycStyles = styled(Box)(({ theme }) => ({
    marginBottom: '60px',
    '.form-container': {
        flex: 1,
        justifyContent: 'space-between',
        marginTop: '20px',
    },
    '.kyc-form': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(3),
        [theme.breakpoints.up('md')]: {
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
        },
    },
    '.otp-container': {
        marginTop: theme.spacing(3),
        gap: theme.spacing(3),
    },
    '.blur-content': {
        opacity: '0.3',
        pointerEvents: 'none',
        userSelect: 'none',
    },
    '.kyc-title': {
        fontSize: '32px',
        lineHeight: '48px',
        fontWeight: 900,
        marginTop: theme.spacing(1),
    },
    '.send-otp-button': {
        textTransform: 'uppercase',
        padding: '8px 48px',
        width: 'fit-content',
    },
    '.success-header': {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing(2),
        marginTop: theme.spacing(1),
        '.success-fetch-tick': {
            background: '#5ecc76',
            width: '48px',
            height: '48px',
        },
    },
    '.kyc-credentials-container': {
        background: theme.palette.common.black,
        padding: theme.spacing(2),
        marginTop: theme.spacing(2.5),
        borderRadius: theme.spacing(2),
        '.kyc-credentials-box': {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing(2),
            '& .MuiFormControl-root': {
                flex: 1,
                '& .MuiInputBase-formControl': {
                    background: '#003A4A',
                    borderRadius: theme.spacing(1),
                    '& .MuiInputBase-input': {
                        color: theme.palette.common.white,
                        WebkitTextFillColor: theme.palette.common.white,
                    },
                },
            },
        },
    },
    '.white-text': {
        color: `${theme.palette.common.white} !important`,
    },
    '.kyc-details-container': {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: theme.spacing(2),
        marginTop: theme.spacing(2),
        '& .kyc-details-title': {
            fontSize: '18px',
            fontWeight: 700,
        },
        '& .kyc-details': {
            background: theme.palette.common.black,
            padding: theme.spacing(2.5),
            marginTop: theme.spacing(1),
            borderRadius: theme.spacing(2.2),
            '& .light-text': {
                color: theme.palette.common.lightgrey,
            },
            '& .text-details': {
                fontWeight: 700,
                fontSize: '1em',
                lineHeight: '24px',
                marginBottom: theme.spacing(2.5),
            },
        },
        '.document-title-container': {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: theme.spacing(2),
            '& .MuiIconButton-root': {
                padding: 0,
            },
        },
    },
}))
