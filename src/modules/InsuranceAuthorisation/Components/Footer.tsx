import { Box, Button, Stack, styled, Typography } from '@mui/material'

export const InsuranceAuthFooter = ({
    otp,
    agentId,
    agentName,
    isOtpSent,
    handleSendOTP,
    handleVerifyOTP,
}: {
    otp: string
    agentId: string
    agentName: string
    isOtpSent: boolean
    handleSendOTP: () => void
    handleVerifyOTP: () => void
}) => (
    <CustomerAuthFooterStyled>
        <Stack className="footer-container">
            <Stack>
                <Typography variant="h6" className="text-content">
                    From {agentName}
                </Typography>
                <Typography variant="caption" className="light-grey-color">
                    WealthRight ID: {agentId}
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
