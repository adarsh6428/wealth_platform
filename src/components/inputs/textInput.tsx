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
    formControlProps?: InputWrapperProps['formControlProps']
}
export const TextInput: FC<ITextInputProps> = ({
    label,
    name = '',
    uppercaseOnly,
    variant = 'dark',
    tooltip,
    maxLength,
    formControlProps,
    // type,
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
            formControlProps={formControlProps}
        >
            <OutlinedInput
                {...register(name, {
                    // valueAsNumber: type === 'number',
                    setValueAs: (value) =>
                        uppercaseOnly ? value?.toUpperCase() : value,
                })}
                sx={{
                    backgroundColor:
                        variant === 'dark'
                            ? 'background.default'
                            : 'background.paper',
                    fontSize: 16,
                    fontWeight: 400,
                    height: 50,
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
                onChange={(e) => {
                    if (e.target.value.length === 1) {
                        return field.onChange(e.target.value.trim())
                    }
                    if (maxLength && e.target.value.length >= maxLength) {
                        const newValue = e.target.value.slice(0, maxLength)
                        if (uppercaseOnly)
                            return field.onChange(newValue.toUpperCase())

                        return field.onChange(newValue)
                    }
                    if (uppercaseOnly) {
                        return field.onChange(e.target.value.toUpperCase())
                    }

                    field.onChange(e)
                }}
                inputProps={{ maxLength }}
                {...props}
            />
        </InputWrapper>
    )
}
