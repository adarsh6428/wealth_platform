import { Box, Button, Stack, styled, Typography } from '@mui/material'

export const InsuranceAuthFooter = ({
    isOtpSent,
    handleSendOTP,
    handleVerifyOTP,
    otp,
}: {
    isOtpSent: boolean
    handleSendOTP: () => void
    handleVerifyOTP: () => void
    otp: string
}) => (
    <CustomerAuthFooterStyled>
        <Stack className="footer-container">
            <Stack>
                <Typography variant="h6" className="text-content">
                    From &lt;Agent&apos;s Name&gt;
                </Typography>
                <Typography variant="caption" className="light-grey-color">
                    WealthRight ID: 9865232
                </Typography>
            </Stack>
            {isOtpSent ? (
                <Button
                    variant="contained"
                    disabled={otp.length !== 6}
                    onClick={() => handleVerifyOTP()}
                >
                    Confirm
                </Button>
            ) : (
                <Button variant="contained" onClick={() => handleSendOTP()}>
                    Next
                </Button>
            )}
        </Stack>
    </CustomerAuthFooterStyled>
)

const CustomerAuthFooterStyled = styled(Box)(({ theme }) => ({
    position: 'fixed',
    bottom: 0,
    zIndex: 1,
    width: '100%',
    padding: theme.spacing(2),
    backgroundColor: 'black',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    maxWidth: '600px',
    '.light-grey-color': {
        color: theme.palette.common.lightgrey,
    },
    '.footer-container': {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
}))
