import { Box, Typography, styled, useTheme } from '@mui/material'

export const AddBankAccount = () => {
    const theme = useTheme()

    return (
        <AddAgentBankAccountStyles>
            <Box sx={{ padding: '40px' }}>
                <Typography className="kyc-title">
                    Bank A/C details to receive incentives & payments..
                </Typography>
            </Box>
        </AddAgentBankAccountStyles>
    )
}

const AddAgentBankAccountStyles = styled(Box)(({ theme }) => ({
    '.kyc-title': {
        fontSize: '32px',
        lineHeight: '48px',
        fontWeight: 900,
        marginTop: theme.spacing(1),
    },
}))
