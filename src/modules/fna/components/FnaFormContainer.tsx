import { Box, styled } from '@mui/material'

export const FnaFormContainer = styled(Box)(({ theme }) => ({
    height: '92vh',
    overflowY: 'auto',
    flex: 1,
    [theme.breakpoints.up('md')]: {
        borderLeft: `1px solid ${theme.palette.divider}`,
    },
}))
