import {
    FormControl,
    FormHelperText,
    InputLabelProps,
    Typography,
} from '@mui/material'
import { FC, PropsWithChildren, ReactNode } from 'react'

export interface InputWrapperProps extends Omit<InputLabelProps, 'children'> {
    label?: ReactNode
    fullWidth?: boolean
    helperText?: string
}

export const InputWrapper: FC<PropsWithChildren<InputWrapperProps>> = ({
    label,
    children,
    error,
    helperText = '',
    fullWidth,
    color,
}) => (
    <FormControl fullWidth={!!fullWidth}>
        <Typography
            color={error ? 'error.main' : color}
            className="label"
            textTransform="initial"
            variant="overline"
            lineHeight={1.5}
            component="label"
        >
            {label}
        </Typography>
        {children}
        <FormHelperText error={error}>{helperText}</FormHelperText>
    </FormControl>
)
