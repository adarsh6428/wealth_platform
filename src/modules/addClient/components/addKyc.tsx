import { BorderColorOutlined, InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Dialog,
    DialogTitle,
    FormControlLabel,
    IconButton,
    Stack,
    Switch,
    TextField,
    Typography,
    styled,
    useMediaQuery,
    useTheme,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import OtpInput from 'react-otp-input'
import { InputWrapper, TextInput } from 'src/components'
import { useKyc } from '../hooks'
import { EAddClientSteps } from '../useAddClient'

export function AddKyc({
    setActiveSteps,
}: {
    setActiveSteps: React.Dispatch<EAddClientSteps>
}) {
    const {
        register,
        watch,
        openSkipKyc,
        setOpenSkipKyc,
        openSendOtp,
        setOpenSendOtp,
    } = useKyc()
    const [otp, setOtp] = useState('')
    const [isEditable, setIsEditable] = useState(false)
    const theme = useTheme()
    const fullScreen = useMediaQuery(theme.breakpoints.up('md'))

    const handleNoKyc = () => {
        // console.log('no kyc')
        setOpenSkipKyc(true)
    }

    const handleSendOtp = () => {
        // console.log('send otp');
        setOpenSendOtp(true)
    }

    const handleSkipKyc = () => {
        setOpenSkipKyc(false)
        setActiveSteps(EAddClientSteps.addDetail)
    }

    const handleOtpChange = (otpValue: SetStateAction<string>) => {
        setOtp(otpValue)
    }

    const NoKycDialog = () => (
        <NoKycDialogStyled className="noKyc-dialog" open={openSkipKyc}>
            <Box className="content-container">
                <DialogTitle className="text-content" variant="h5">
                    Are you sure your client wants to skip KYC?
                </DialogTitle>
                <Stack className="button-container">
                    <Button
                        onClick={() => handleSkipKyc()}
                        variant="outlined"
                        color="secondary"
                    >
                        Skip KYC
                    </Button>
                    <Button
                        className="button"
                        onClick={() => setOpenSkipKyc(false)}
                        variant="contained"
                    >
                        Cancel
                    </Button>
                </Stack>
            </Box>
        </NoKycDialogStyled>
    )

    const OtpVerification = () => (
        <AddKycContainer sx={{ width: '100%' }}>
            <Card className="form-container">
                <Box>
                    <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Stack className="otpNumber-details">
                            <Typography variant="h6">XXXXXXDumyNum</Typography>
                            <Box className="phoneNum-container">
                                <Typography variant="body2">
                                    Otp Sent to{' '}
                                </Typography>
                                {!isEditable ? (
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                    >
                                        XXXXXXDumyNum
                                    </Typography>
                                ) : (
                                    <input
                                        style={{
                                            backgroundColor: 'transparent',
                                            border: '0px',
                                        }}
                                        value="XXXXXXDumyNum"
                                    />
                                )}
                            </Box>
                        </Stack>
                        <IconButton onClick={() => setOpenSendOtp(false)}>
                            <BorderColorOutlined sx={{ color: 'white' }} />
                        </IconButton>
                    </Box>

                    <Box mt={2}>
                        <Typography variant="overline">OTP</Typography>
                        <OtpInput
                            value={otp}
                            onChange={() => console.log('some work here')}
                            numInputs={6}
                            renderInput={(props) => (
                                <TextField
                                    sx={{ flex: 1, padding: '4px' }}
                                    {...props}
                                />
                            )}
                        />
                    </Box>
                    <Box
                        mt={4}
                        mb={1}
                        width="100%"
                        justifyContent="center"
                        display="flex"
                    >
                        <Button className="button" variant="contained">
                            FETCH DATA
                        </Button>
                    </Box>
                </Box>
            </Card>
        </AddKycContainer>
    )

    return (
        <AddKycContainer>
            <Typography className="dialog-label" variant="h5">
                Let&apos;s take PAN and Aadhaar first for quicker
                personalisation.
            </Typography>

            {fullScreen ? (
                <Card className="form-container">
                    <>
                        <Stack
                            className="form"
                            onSubmit={() => console.log('form submitted')}
                        >
                            <Stack
                                gap={2}
                                sx={{
                                    flexDirection: { xs: 'column', md: 'row' },
                                }}
                            >
                                <Box flex={1}>
                                    <InputWrapper label="PAN">
                                        <TextInput
                                            fullWidth
                                            {...register('panNumber')}
                                        />
                                    </InputWrapper>
                                    <Box className="switch-container">
                                        <FormControlLabel
                                            label="NOT AVAILABLE?"
                                            control={<Switch />}
                                            {...register('panNotAvaibale')}
                                        />
                                    </Box>
                                </Box>
                                <Box
                                    // sx={{ marginTop: { xs: 3, md: 0 } }}
                                    flex={1}
                                >
                                    <InputWrapper label="Aadhar Number">
                                        <TextInput
                                            fullWidth
                                            {...register('aadharNumber')}
                                        />
                                    </InputWrapper>
                                    <Box className="aadhar-subtext">
                                        <InfoOutlined fontSize="small" />
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                fontSize: { xs: 11, md: 16 },
                                            }}
                                        >
                                            Re-confirm if Aadhaar is linked with
                                            phone / email.
                                        </Typography>
                                    </Box>
                                </Box>
                            </Stack>

                            <Box className="consent">
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            {...register('consentForKyc')}
                                        />
                                    }
                                    label={
                                        <Typography
                                            lineHeight="24px !important"
                                            variant="overline"
                                        >
                                            I CONSENT SUMMIT-ADVISORS TO FETCH
                                            MY DATA FROM GIVEN DETAILS
                                        </Typography>
                                    }
                                />
                            </Box>
                        </Stack>
                        <NoKycDialog />
                    </>
                </Card>
            ) : null}
            {/* {!openSendOtp ? (
                <Card className="form-container">
                    <>
                        <Stack
                            className="form"
                            onSubmit={() => console.log('form submitted')}
                        >
                            <Stack
                                gap={2}
                                sx={{
                                    flexDirection: { xs: 'column', md: 'row' },
                                }}
                            >
                                <Box flex={1}>
                                    <InputWrapper label="PAN">
                                        <TextInput
                                            fullWidth
                                            {...register('panNumber')}
                                        />
                                    </InputWrapper>
                                    <Box className="switch-container">
                                        <FormControlLabel
                                            label="NOT AVAILABLE?"
                                            control={<Switch />}
                                            {...register('panNotAvaibale')}
                                        />
                                    </Box>
                                </Box>
                                <Box
                                    // sx={{ marginTop: { xs: 3, md: 0 } }}
                                    flex={1}
                                >
                                    <InputWrapper label="Aadhar Number">
                                        <TextInput
                                            fullWidth
                                            {...register('aadharNumber')}
                                        />
                                    </InputWrapper>
                                    <Box className="aadhar-subtext">
                                        <InfoOutlined fontSize="small" />
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                fontSize: { xs: 11, md: 16 },
                                            }}
                                        >
                                            Re-confirm if Aadhaar is linked with
                                            phone / email.
                                        </Typography>
                                    </Box>
                                </Box>
                            </Stack>

                            <Box className="consent">
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            {...register('consentForKyc')}
                                        />
                                    }
                                    label={
                                        <Typography
                                            lineHeight="24px !important"
                                            variant="overline"
                                        >
                                            I CONSENT SUMMIT-ADVISORS TO FETCH
                                            MY DATA FROM GIVEN DETAILS
                                        </Typography>
                                    }
                                />
                            </Box>
                        </Stack>
                        <NoKycDialog />
                    </>
                </Card>
            ) : (
                <OtpVerification />
            )} */}

            {!openSendOtp ? (
                <Box className="button-container">
                    <Button
                        onClick={
                            watch('consentForKyc') ? handleSendOtp : handleNoKyc
                        }
                        className="button"
                        variant="contained"
                    >
                        {watch('consentForKyc') ? 'Send OTP' : 'Skip KYC'}
                    </Button>
                </Box>
            ) : null}
        </AddKycContainer>
    )
}

const NoKycDialogStyled = styled(Dialog)(({ theme }) => ({
    '.MuiPaper-root ': {
        borderRadius: theme.spacing(3),
    },
    borderRadius: theme.spacing(3),
    // padding: theme.spacing(3),
    // '.noKyc-dialog': {
    padding: theme.spacing(3),
    '.content-container': {
        gap: theme.spacing(3),
        '.text-content': {
            fontWeight: 800,
        },
        '.button-container': {
            gap: theme.spacing(1),
            padding: theme.spacing(2),
            '.button': {
                borderRadius: theme.spacing(3),
            },
        },
    },
    // },
}))

const AddKycContainer = styled(Stack)(({ theme }) => ({
    marginTop: theme.spacing(2),
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing(2),
    gap: theme.spacing(2),
    // position:'relative',
    [theme.breakpoints.up('md')]: {
        alignItems: 'start',
        padding: theme.spacing(4),
    },
    '.dialog-label': {},
    '.form-container': {
        width: '100%',
        borderRadius: 18,
        padding: theme.spacing(1.5),

        '.otpNumber-details': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(1),
            '.phoneNum-container': {
                display: 'flex',
                gap: theme.spacing(0.5),
            },
        },
        '.form': {
            display: 'flex',

            [theme.breakpoints.up('md')]: {
                gap: theme.spacing(2),
                // flexDirection: 'row',
            },

            '.switch-container': {
                display: 'flex',
            },
            '.aadhar-subtext': {
                display: 'flex',
                alignItems: 'center',
                gap: theme.spacing(1),
                marginTop: theme.spacing(2),
            },
            '.consent': {
                display: 'flex',
                alignItems: 'center',
                gap: theme.spacing(1),
                // marginTop: theme.spacing(4),
            },
        },
    },
    '.button': {
        flex: 1,
        borderRadius: 24,
    },

    '.button-container': {
        // backgroundColor: 'black',
        height: 50,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(4),
        justifyContent: 'center',
        position: 'absolute',
        bottom: 0,
        '.button': {
            flex: 1,
            borderRadius: 24,
        },
        [theme.breakpoints.up('md')]: {
            justifyContent: 'flex-end',
            '.button': {
                flex: 0.2,
                borderRadius: 0,
                // padding: '5px 150px',
            },
        },
    },
}))
