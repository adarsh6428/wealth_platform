import { VisibilityOffOutlined, VisibilityOutlined } from '@mui/icons-material'
import { IconButton, OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC, useState } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

interface IPasswordInputProps extends OutlinedInputProps {
    maxLength?: number
}

export const PasswordInput: FC<IPasswordInputProps & { tooltip?: string }> = ({
    label,
    name = '',
    tooltip,
    maxLength = 0,
    type,
    ...props
}) => {
    const { control, register } = useFormContext()
    const [showPassword, setShowPassword] = useState(false)
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })

    return (
        <InputWrapper
            tooltip={tooltip}
            label={label}
            error={!!error}
            helperText={error?.message}
        >
            <OutlinedInput
                {...register(name)}
                onBlur={(e) => {
                    register(name).onBlur?.(e)
                    setShowPassword(true)
                }}
                type={showPassword ? 'password' : type ?? 'text'}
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
                inputProps={{ maxLength }}
            />
        </InputWrapper>
    )
}
