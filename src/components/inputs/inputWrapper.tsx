import { InputLabelProps, Stack, Typography } from '@mui/material'
import { FC, PropsWithChildren, ReactNode } from 'react'

export interface InputWrapperProps extends Omit<InputLabelProps, 'children'> {
    label?: ReactNode
    fullWidth?: boolean
}

export const InputWrapper: FC<PropsWithChildren<InputWrapperProps>> = ({
    label,
    children,
    error,
    fullWidth,
    color,
}) => (
    <Stack width={fullWidth ? '100%' : undefined}>
        <Typography
            color={error ? 'error.main' : color}
            className="label"
            textTransform="initial"
            variant="overline"
            component="label"
        >
            {label}
        </Typography>
        {children}
    </Stack>
)
