import { Box, Stack, styled, Typography } from '@mui/material'

export const InsuranceAuthHeader = ({
    customerName,
}: {
    customerName: string
}) => (
    <CustomerAuthHeaderStyled>
        <Box component="img" src="/assets/images/logo.svg" height="52px" />
        <Stack>
            <Typography variant="h6" className="text-content">
                Secure Transaction Approval
            </Typography>
            <Typography variant="caption" className="light-grey-color">
                For {customerName}
            </Typography>
        </Stack>
    </CustomerAuthHeaderStyled>
)

const CustomerAuthHeaderStyled = styled(Box)(({ theme }) => ({
    position: 'sticky',
    top: 0,
    zIndex: 1,
    padding: theme.spacing(2),
    paddingBottom: theme.spacing(1),
    backgroundColor: 'black',
    display: 'flex',
    flexDirection: 'row',
    gap: theme.spacing(2),
    maxWidth: '600px',
    borderBottom: '1px solid #333',
    '.light-grey-color': {
        color: theme.palette.common.lightgrey,
    },
}))
