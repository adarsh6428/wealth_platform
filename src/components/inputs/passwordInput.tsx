import { VisibilityOffOutlined, VisibilityOutlined } from '@mui/icons-material'
import { IconButton, OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC, useState } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

type IPasswordInputProps = OutlinedInputProps

export const PasswordInput: FC<IPasswordInputProps> = ({
    label,
    name = '',
    ...props
}) => {
    const { control, register } = useFormContext()
    const [showPassword, setShowPassword] = useState(false)
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })

    return (
        <InputWrapper label={label} error={!!error} helperText={error?.message}>
            <OutlinedInput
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
                {...register(name)}
                value={field?.value ?? ''}
                {...props}
            />
        </InputWrapper>
    )
}
