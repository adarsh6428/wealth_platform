import {
    InputAdornment,
    OutlinedInput,
    OutlinedInputProps,
} from '@mui/material'
import { useController, useFormContext } from 'react-hook-form'
import { useCountryContext } from 'src/providers'
import { InputWrapper } from '.'

interface IPhoneInputProps extends OutlinedInputProps {
    label: string
    name: string
    tooltip?: string
}
export function PhoneInput({
    label,
    name,
    tooltip,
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
                type="number"
                {...register(name)}
                value={field?.value}
                startAdornment={
                    <InputAdornment position="start">{dialCode}</InputAdornment>
                }
                {...props}
            />
        </InputWrapper>
    )
}
