import { Box, BoxProps, styled } from '@mui/material'
import { FC, PropsWithChildren } from 'react'

export const FNABottomNavContainer: FC<PropsWithChildren<BoxProps>> = ({
    children,
    ...props
}) => (
    <ButtonWrapperStyled {...props}>
        <Box />
        {children}
    </ButtonWrapperStyled>
)

const ButtonWrapperStyled = styled(Box)(() => ({
    marginTop: 'auto',
    bottom: 0,
    left: 0,
    width: '100%',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    position: 'sticky',
    textDecoration: 'underline',
}))
