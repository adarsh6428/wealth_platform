import { VisibilityOffOutlined, VisibilityOutlined } from '@mui/icons-material'
import {
    IconButton,
    OutlinedInput,
    OutlinedInputProps,
    useTheme,
} from '@mui/material'
import { FC, useState } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { alphaNumericRegex, numberRegex } from 'src/utilities'
import { InputWrapper } from '.'

interface IPasswordInputProps extends OutlinedInputProps {
    maxLength?: number
    tooltip?: string
    uppercaseOnly?: boolean
    inputType?: string
}

export const PasswordInput: FC<IPasswordInputProps & { tooltip?: string }> = ({
    label,
    name = '',
    maxLength = 0,
    tooltip,
    type,
    uppercaseOnly,
    disabled,
    inputType,
    ...props
}) => {
    const theme = useTheme()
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
                type={showPassword ? 'password' : 'text'}
                endAdornment={
                    <IconButton
                        disabled={disabled}
                        onClick={() => {
                            if (disabled) {
                                return
                            }
                            setShowPassword((prev: boolean) => !prev)
                        }}
                        aria-label="Show / Hide password"
                    >
                        {showPassword ? (
                            <VisibilityOffOutlined
                                sx={{ color: theme.palette.info.light }}
                            />
                        ) : (
                            <VisibilityOutlined
                                sx={{ color: theme.palette.info.light }}
                            />
                        )}
                    </IconButton>
                }
                value={field?.value ?? ''}
                onChange={(e) => {
                    let value = e.target.value.trimStart()
                    if (type === 'number') {
                        if (!numberRegex.test(value) && value !== '')
                            return field.onChange(field.value)
                    }
                    if (maxLength && e.target.value.length >= maxLength) {
                        value = value.slice(0, maxLength)
                    }
                    if (uppercaseOnly) {
                        value = value.toUpperCase()
                    }
                    if (inputType === 'PAN') {
                        value = value.replace(alphaNumericRegex, '')
                    }
                    return field.onChange(value)
                }}
                inputProps={{
                    maxLength,
                    inputMode: type === 'number' ? 'numeric' : 'text',
                }}
                {...props}
                disabled={disabled}
            />
        </InputWrapper>
    )
}
