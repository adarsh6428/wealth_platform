import { InputAdornment, OutlinedInput } from '@mui/material'
import { useController, useFormContext } from 'react-hook-form'
import { useCountryContext } from 'src/providers'
import { InputWrapper } from '.'

interface IPhoneInputProps {
    label: string
    name: string
}
export function PhoneInput({ label, name }: IPhoneInputProps) {
    const { control, register } = useFormContext()
    const { dialCode } = useCountryContext()

    const {
        field,
        fieldState: { error },
    } = useController({ name, control })

    return (
        <InputWrapper label={label} error={!!error} helperText={error?.message}>
            <OutlinedInput
                type="number"
                {...register(name)}
                value={field?.value}
                startAdornment={
                    <InputAdornment position="start">{dialCode}</InputAdornment>
                }
            />
        </InputWrapper>
    )
}
