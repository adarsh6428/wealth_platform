import { Box, styled } from '@mui/material'

export const FnaFormContainer = styled(Box)(({ theme }) => ({
    height: 'calc(100vh - 50px)',
    overflowY: 'auto',
    flex: 1,
    [theme.breakpoints.up('md')]: {
        borderLeft: `1px solid ${theme.palette.divider}`,
    },
}))
