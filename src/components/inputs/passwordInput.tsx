import { VisibilityOffOutlined, VisibilityOutlined } from '@mui/icons-material'
import { IconButton, OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC, forwardRef, useState } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

type IPasswordInputProps = OutlinedInputProps

export const PasswordInput: FC<IPasswordInputProps> = forwardRef(
    ({ label, name = '', ...props }, ref) => {
        const { control } = useFormContext()
        const [showPassword, setShowPassword] = useState(false)
        const {
            field,
            fieldState: { error },
        } = useController({ name, control })

        return (
            <InputWrapper
                label={label}
                error={!!error}
                helperText={error?.message}
            >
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
            </InputWrapper>
        )
    }
)
