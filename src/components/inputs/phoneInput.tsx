import {
    InputAdornment,
    OutlinedInput,
    OutlinedInputProps,
} from '@mui/material'
import { useController, useFormContext } from 'react-hook-form'
import { useCountryContext } from 'src/providers'
import { numericRegex } from 'src/utilities'
import { InputWrapper } from '.'

interface IPhoneInputProps extends OutlinedInputProps {
    label: string
    name: string
    tooltip?: string
    variant?: 'light' | 'dark'
    numericOnly?: boolean
}
export function PhoneInput({
    label,
    name,
    tooltip,
    variant = 'light',
    numericOnly,
    ...props
}: IPhoneInputProps) {
    const { control, register } = useFormContext()
    const { dialCode } = useCountryContext()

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
                inputProps={{
                    inputMode: 'numeric',
                }}
                {...register(name)}
                value={field?.value}
                startAdornment={
                    <InputAdornment position="start">{dialCode}</InputAdornment>
                }
                sx={{
                    backgroundColor:
                        variant === 'dark'
                            ? 'background.default'
                            : 'background.paper',
                    fontSize: 16,
                    fontWeight: 400,
                    height: 50,
                }}
                onChange={(e) => {
                    const inputElement = e.target as HTMLInputElement
                    let { value } = inputElement
                    if (numericOnly) {
                        value = value.replace(numericRegex, '')
                    }
                    field.onChange(value)
                }}
                {...props}
            />
        </InputWrapper>
    )
}
