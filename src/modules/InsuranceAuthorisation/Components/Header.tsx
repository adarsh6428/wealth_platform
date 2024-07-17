import { Box, Stack, styled, Typography, useTheme } from '@mui/material'

export const InsuranceAuthHeader = () => {
    const theme = useTheme()

    return (
        <CustomerAuthHeaderStyled>
            <Box component="img" src="/assets/images/logo.svg" height="52px" />
            <Stack>
                <Typography variant="h6" className="text-content">
                    Secure Transaction Approval
                </Typography>
                <Typography variant="caption" className="light-grey-color">
                    For &lt;Customer Name&gt;
                </Typography>
            </Stack>
        </CustomerAuthHeaderStyled>
    )
}

const CustomerAuthHeaderStyled = styled(Box)(({ theme }) => ({
    position: 'sticky',
    top: 0,
    zIndex: 1,
    padding: theme.spacing(2),
    backgroundColor: 'black',
    display: 'flex',
    flexDirection: 'row',
    gap: theme.spacing(2),
    '.light-grey-color': {
        color: theme.palette.common.lightgrey,
    },
    maxWidth: '600px',
}))
