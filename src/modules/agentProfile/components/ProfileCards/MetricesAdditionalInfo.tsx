import { Box, Button, Dialog, Typography, useTheme } from '@mui/material'

export const MetricesAdditionalInfo = ({
    contentShow,
    handleContentShow,
}: {
    contentShow: boolean
    handleContentShow: () => void
}) => {
    const theme = useTheme()

    return (
        <Dialog
            open={contentShow}
            onClose={handleContentShow}
            PaperProps={{
                style: {
                    padding: theme.spacing(3),
                    borderRadius: theme.spacing(2),
                    background: theme.palette.primary.dark,
                },
            }}
        >
            <Typography variant="body2">Performance Metric</Typography>
            <Typography variant="h4" sx={{ mt: 2 }}>
                Renewals
            </Typography>
            <Typography variant="h6" sx={{ mt: 2 }}>
                What is &apos;Renewal Score&apos;?
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
                Renewal Score is a critical metric that predicts whether clients
                will renew their insurance policies or investments. It reflects
                client satisfaction and impacts your long-term earnings.
            </Typography>
            <Typography variant="h6" sx={{ mt: 2 }}>
                Deciding Factors:
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
                Factors influencing your Renewal Score include client
                satisfaction, claims history, consistent payments, sound
                financial advice, and product performance.
            </Typography>
            <Box mt={2} sx={{ textAlign: 'center' }}>
                <Button
                    sx={{ color: '#33BADD', background: 'none' }}
                    onClick={handleContentShow}
                >
                    CLOSE
                </Button>
            </Box>
        </Dialog>
    )
}
