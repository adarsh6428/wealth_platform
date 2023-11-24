import { Box, BoxProps, styled } from '@mui/material'
import { Children, FC, PropsWithChildren } from 'react'

interface IButtonContainerProps extends BoxProps {
    noBackground?: boolean
}

export const ButtonContainer: FC<PropsWithChildren<IButtonContainerProps>> = ({
    children,
    noBackground = false,
    ...props
}) => (
    <ButtonWrapperStyled
        style={{
            justifyContent:
                Children.toArray(children).length > 1
                    ? 'space-between'
                    : 'flex-end',
            backgroundColor: noBackground ? 'transparent' : 'common.black',
        }}
        {...props}
    >
        {children}
    </ButtonWrapperStyled>
)

const ButtonWrapperStyled = styled(Box)(({ theme }) => ({
    marginTop: 'auto',
    padding: theme.spacing(2),
    bottom: 0,
    left: 0,
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    position: 'sticky',
    backgroundColor: theme.palette.common.black,
    gap: theme.spacing(2),
    [theme.breakpoints.up('md')]: {
        justifyContent: 'space-between',
    },
}))
