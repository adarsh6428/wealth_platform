import { VisibilityOffOutlined, VisibilityOutlined } from '@mui/icons-material'
import { IconButton, OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC, useState } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

interface IPasswordInputProps extends OutlinedInputProps {
    maxLength?: number
    tooltip?: string
    uppercaseOnly?: boolean
}

const numberRegex = /^[\s\d]*$/

export const PasswordInput: FC<IPasswordInputProps & { tooltip?: string }> = ({
    label,
    name = '',
    maxLength = 0,
    tooltip,
    type,
    uppercaseOnly,
    disabled,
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
                        disabled={disabled}
                        onClick={() => {
                            if (disabled) {
                                return
                            }
                            setShowPassword((prev: boolean) => !prev)
                        }}
                    >
                        {showPassword ? (
                            <VisibilityOffOutlined />
                        ) : (
                            <VisibilityOutlined />
                        )}
                    </IconButton>
                }
                value={field?.value ?? ''}
                onChange={(e) => {
                    if (type === 'number') {
                        if (numberRegex.test(e.target.value)) {
                            if (
                                maxLength &&
                                e.target.value.length >= maxLength
                            ) {
                                return field.onChange(
                                    e.target.value.slice(0, maxLength)
                                )
                            }
                            return field.onChange(e.target.value)
                        }
                        e.preventDefault()
                        return
                    }
                    if (uppercaseOnly) {
                        return field.onChange(e.target.value.toUpperCase())
                    }
                    field.onChange(e.target.value)
                }}
                inputProps={{ maxLength }}
                {...props}
                disabled={disabled}
            />
        </InputWrapper>
    )
}
