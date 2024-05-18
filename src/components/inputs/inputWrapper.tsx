import { InfoOutlined } from '@mui/icons-material'
import {
    ClickAwayListener,
    FormControl,
    FormControlProps,
    FormHelperText,
    InputLabelProps,
    Stack,
    Tooltip,
    Typography,
} from '@mui/material'
import { FC, PropsWithChildren, ReactNode, useState } from 'react'

export interface InputWrapperProps extends Omit<InputLabelProps, 'children'> {
    label?: ReactNode
    fullWidth?: boolean
    helperText?: string
    tooltip?: string
    formControlProps?: Omit<FormControlProps, 'children'>
}

export const InputWrapper: FC<PropsWithChildren<InputWrapperProps>> = ({
    label,
    children,
    error,
    helperText = '',
    fullWidth,
    color,
    tooltip,
    formControlProps,
}) => {
    const [openTooltip, setOpenTooltip] = useState(false)
    return (
        <FormControl
            error={error}
            fullWidth={!!fullWidth}
            {...formControlProps}
        >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Typography
                    flex={1}
                    color={error ? 'error.main' : color}
                    className="label"
                    textTransform="initial"
                    variant="overline"
                    lineHeight={1.5}
                    style={{ fontSize: '1rem' }}
                    py={label ? 1 : 0}
                    component="label"
                >
                    {label}
                </Typography>
                {tooltip ? (
                    <ClickAwayListener
                        onClickAway={() => setOpenTooltip(false)}
                    >
                        <Tooltip
                            // onClose={() => setOpenTooltip(false)}
                            open={openTooltip}
                            title={tooltip}
                        >
                            <InfoOutlined
                                onClick={() =>
                                    openTooltip
                                        ? setOpenTooltip(false)
                                        : setOpenTooltip(true)
                                }
                                onMouseOver={() => setOpenTooltip(true)}
                                onMouseLeave={() => setOpenTooltip(false)}
                            />
                        </Tooltip>
                    </ClickAwayListener>
                ) : null}
            </Stack>
            <Stack flex={1}>
                {children}
                <FormHelperText error={error}>{helperText}</FormHelperText>
            </Stack>
        </FormControl>
    )
}
