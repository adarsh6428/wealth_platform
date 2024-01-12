import {
    Box,
    Button,
    Chip,
    CircularProgress,
    FormHelperText,
    Stack,
    Typography,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useNomineeAuthentication } from '../../..'

interface IOtpVerificationProps {
    name: string
    applicantNumber: string
    customerId: string
    isAuthenticated: boolean
}

export const OtpVerification = ({
    applicantNumber,
    name,
    customerId,
    isAuthenticated,
}: IOtpVerificationProps) => {
    const {
        otp,
        setOtp,
        otpError,
        isGeneratingOtp,
        resendOtpCounter,
        handleOtp,
        isPending,
        resendOtp,
        postOtp,
        getUserIp,
        sendOtpForNomineeAuth,
    } = useNomineeAuthentication(customerId)

    const isVerificationPending = isAuthenticated ? false : isPending

    const isLoading =
        postOtp.isLoading ||
        sendOtpForNomineeAuth.isLoading ||
        getUserIp.isLoading
    return (
        <Stack
            borderRadius={4}
            bgcolor="background.paper"
            direction="column"
            gap={1}
            p={2}
            border={2}
            borderColor={isVerificationPending ? 'transparent' : 'success.main'}
        >
            <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2">{applicantNumber}</Typography>
                <Chip
                    size="small"
                    label={isVerificationPending ? 'PENDING' : 'VERIFIED'}
                    sx={{
                        backgroundColor: isVerificationPending
                            ? 'warning.light'
                            : 'success.main',
                        color: 'common.white',
                        fontWeight: 700,
                        fontSize: 11,
                    }}
                />
            </Stack>
            <Typography variant="h6">{name}</Typography>
            {isGeneratingOtp && isVerificationPending && (
                <>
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
                    <Stack
                        alignItems="center"
                        direction="row"
                        justifyContent="space-between"
                    >
                        <Button
                            disabled={resendOtpCounter !== 0}
                            variant="text"
                            onClick={resendOtp}
                        >
                            RESEND
                        </Button>
                        {resendOtpCounter !== 0 && (
                            <Typography variant="body2" fontSize={11}>
                                {' '}
                                Available in {resendOtpCounter}s
                            </Typography>
                        )}
                    </Stack>
                </>
            )}
            {isVerificationPending && (
                <Button
                    onClick={!isLoading ? handleOtp : undefined}
                    variant="contained"
                >
                    {isLoading ? (
                        <CircularProgress color="secondary" size={26} />
                    ) : (
                        <Box>
                            {isGeneratingOtp ? 'VERIFY OTP' : 'GENERATE OTP'}
                        </Box>
                    )}
                </Button>
            )}
        </Stack>
    )
}
