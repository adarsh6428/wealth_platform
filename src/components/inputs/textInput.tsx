import { OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC, useState } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { maskString } from 'src/utilities'
import { InputWrapper, InputWrapperProps } from '.'

type ITextInputProps = OutlinedInputProps & {
    masked?: boolean
    uppercaseOnly?: boolean
    maskChar?: Parameters<typeof maskString>[2]
    variant?: 'light' | 'dark'
    tooltip?: InputWrapperProps['tooltip']
    maxLength?: number
}
export const TextInput: FC<ITextInputProps> = ({
    label,
    name = '',
    uppercaseOnly,
    variant = 'dark',
    tooltip,
    maxLength,
    ...props
}) => {
    const [isInputFocused, setIsInputFocused] = useState(false)
    const { control, register } = useFormContext()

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
                {...register(name, {
                    setValueAs: (value) =>
                        uppercaseOnly ? value.toUpperCase() : value,
                })}
                sx={{
                    backgroundColor:
                        variant === 'dark'
                            ? 'background.default'
                            : 'background.paper',
                    fontSize: 16,
                    fontWeight: 400,
                    height: 50,
                    // input: {
                    //     '&.Mui-disabled': {
                    //         color: 'white !important',
                    //         backgroundColor: 'red !important',
                    //     },
                    // },
                }}
                onBlur={(e) => {
                    register(name).onBlur?.(e)
                    setIsInputFocused(false)
                }}
                onFocus={() => setIsInputFocused(true)}
                value={
                    !isInputFocused && props?.masked
                        ? maskString(field.value)
                        : field?.value ?? ''
                }
                // TODO: Fix this

                onChange={(e) => {
                    if (maxLength && e.target.value.length <= maxLength) {
                        return field.onChange(e)
                    }
                    field.onChange(e)
                }}
                {...props}
                inputProps={{ maxLength }}
            />
        </InputWrapper>
    )
}
