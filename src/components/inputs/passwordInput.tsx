import { VisibilityOffOutlined, VisibilityOutlined } from '@mui/icons-material'
import {
    FormControl,
    FormHelperText,
    IconButton,
    OutlinedInput,
    OutlinedInputProps,
    Typography,
} from '@mui/material'
import { FC, forwardRef, useState } from 'react'
import { UseControllerProps, useController } from 'react-hook-form'

type IPasswordInputProps = OutlinedInputProps &
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Pick<UseControllerProps<any>, 'control'>
export const PasswordInput: FC<IPasswordInputProps> = forwardRef(
    ({ control, label, ...props }, ref) => {
        const [showPassword, setShowPassword] = useState(false)
        const {
            field,
            fieldState: { error },
        } = useController({ name: props?.name ?? '', control })

        return (
            <FormControl fullWidth={props?.fullWidth} error={!!error}>
                <Typography
                    color={error ? 'error.main' : props?.color}
                    className="label"
                    textTransform="initial"
                    variant="overline"
                    lineHeight={1.5}
                    component="label"
                >
                    {label}
                </Typography>

                <OutlinedInput
                    ref={ref}
                    type={showPassword ? 'password' : 'text'}
                    endAdornment={
                        <IconButton
                            onClick={() =>
                                setShowPassword((prev: boolean) => !prev)
                            }
                        >
                            {showPassword ? (
                                <VisibilityOffOutlined />
                            ) : (
                                <VisibilityOutlined />
                            )}
                        </IconButton>
                    }
                    value={field?.value ?? ''}
                    {...props}
                />
                <FormHelperText>{error?.message}</FormHelperText>
            </FormControl>
        )
    }
)
