import { OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { useCountryContext } from 'src/providers'
import { InputWrapper } from '.'

export const CurrencyInput: FC<OutlinedInputProps> = ({
    label,
    name = '',
    ...props
}) => {
    const { control, register } = useFormContext()
    const {
        fieldState: { error },
    } = useController({ name, control })
    const { Icon } = useCountryContext()

    return (
        <InputWrapper label={label} error={!!error} helperText={error?.message}>
            <OutlinedInput
                type="number"
                {...register(name)}
                startAdornment={Icon || null}
                {...props}
            />
        </InputWrapper>
    )
}
