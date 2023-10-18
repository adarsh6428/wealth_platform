import { InfoOutlined } from '@mui/icons-material'
import {
    FormControl,
    FormHelperText,
    InputLabelProps,
    Stack,
    Tooltip,
    Typography,
} from '@mui/material'
import { FC, PropsWithChildren, ReactNode } from 'react'

export interface InputWrapperProps extends Omit<InputLabelProps, 'children'> {
    label?: ReactNode
    fullWidth?: boolean
    helperText?: string
    tooltip?: string
}

export const InputWrapper: FC<PropsWithChildren<InputWrapperProps>> = ({
    label,
    children,
    error,
    helperText = '',
    fullWidth,
    color,
    tooltip,
}) => (
    <FormControl error={error} fullWidth={!!fullWidth}>
        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
        >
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
            {tooltip ? (
                <Tooltip title={tooltip}>
                    <InfoOutlined />
                </Tooltip>
            ) : null}
        </Stack>
        {children}
        <FormHelperText error={error}>{helperText}</FormHelperText>
    </FormControl>
)
