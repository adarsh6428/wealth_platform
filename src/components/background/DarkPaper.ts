import { Paper, styled } from '@mui/material'

export const DarkPaper = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.background.default,
    height: '100%',
    maxHeight: '100% !important',
}))
