import { Box, styled } from '@mui/material'
import { FC, PropsWithChildren } from 'react'

export const ButtonContainer: FC<PropsWithChildren> = ({ children }) => (
    <ButtonWrapperStyled>{children}</ButtonWrapperStyled>
)

const ButtonWrapperStyled = styled(Box)(({ theme }) => ({
    marginTop: 'auto',
    padding: theme.spacing(2),
    bottom: 0,
    left: 0,
    backgroundColor: theme.palette.background.default,
    width: '100%',
    display: 'flex',
    gap: theme.spacing(2),
    [theme.breakpoints.up('md')]: {
        justifyContent: 'space-between',
    },
}))
