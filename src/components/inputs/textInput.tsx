import { OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC, forwardRef, useState } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { maskString } from 'src/utilities'
import { InputWrapper } from '.'

type ITextInputProps = OutlinedInputProps & {
    masked?: boolean
    maskChar?: Parameters<typeof maskString>[2]
}
export const TextInput: FC<ITextInputProps> = forwardRef(
    ({ label, name = '', ...props }, ref) => {
        const [isInputFocused, setIsInputFocused] = useState(false)
        const { control, register } = useFormContext()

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
                    {...register(name)}
                    onBlur={(e) => {
                        register(name).onBlur?.(e)
                        setIsInputFocused(false)
                    }}
                    onFocus={() => setIsInputFocused(true)}
                    ref={ref}
                    value={
                        !isInputFocused && props?.masked
                            ? maskString(field.value)
                            : field?.value ?? ''
                    }
                    {...props}
                />
            </InputWrapper>
        )
    }
)
