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
    <FormControl error={error} fullWidth={!!fullWidth}>
        <Typography
            color={error ? 'error.main' : color}
            className="label"
            textTransform="initial"
            variant="overline"
            style={{ fontSize: '1rem' }}
            component="label"
        >
            {label}
        </Typography>
        {children}
        <FormHelperText error={error}>{helperText}</FormHelperText>
    </FormControl>
)
