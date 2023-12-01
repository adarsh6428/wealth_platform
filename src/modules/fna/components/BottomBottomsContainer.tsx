import { Box, BoxProps, styled } from '@mui/material'
import { FC, PropsWithChildren } from 'react'

export const FNABottomNavContainer: FC<PropsWithChildren<BoxProps>> = ({
    children,
    ...props
}) => <ButtonWrapperStyled {...props}>{children}</ButtonWrapperStyled>

const ButtonWrapperStyled = styled(Box)(() => ({
    marginTop: 'auto',
    bottom: 0,
    left: 0,
    width: '100%',
    display: 'grid',
    paddingLeft: 8,
    paddingRight: 8,
    gridTemplateColumns: '1fr auto 1fr',
    position: 'sticky',
    textDecoration: 'underline',
}))
