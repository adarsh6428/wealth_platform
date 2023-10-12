import { Button, ButtonProps, Stack } from '@mui/material'
import React, { PropsWithChildren } from 'react'
import { useViewPort } from 'src/hooks'

interface INextButtonProps extends PropsWithChildren<ButtonProps> {
    btnText?: string
}

export const NextButton: React.FC<INextButtonProps> = ({
    btnText = 'Next',
    children,
    ...rest
}) => {
    const { isDesktop } = useViewPort()
    return (
        <Stack
            sx={{
                gap: 1.5,
                position: isDesktop ? 'relative' : 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                backgroundColor: isDesktop ? '' : '#000',
                padding: 2,
                justifyContent: isDesktop ? 'flex-end' : 'center',
                alignItems: 'center',
            }}
        >
            {children}
            <Button
                variant="contained"
                color="primary"
                fullWidth={!isDesktop}
                {...rest}
            >
                {btnText}
            </Button>
        </Stack>
    )
}
