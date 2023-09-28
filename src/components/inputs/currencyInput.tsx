import { OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC, forwardRef } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { useCountryContext } from 'src/providers'
import { InputWrapper } from '.'

export const CurrencyInput: FC<OutlinedInputProps> = forwardRef(
    ({ label, name = '', ...props }, ref) => {
        const { control } = useFormContext()
        const {
            fieldState: { error },
        } = useController({ name, control })
        const { Icon } = useCountryContext()

        return (
            <InputWrapper
                label={label}
                error={!!error}
                helperText={error?.message}
            >
                <OutlinedInput
                    type="number"
                    ref={ref}
                    startAdornment={Icon || null}
                    {...props}
                />
            </InputWrapper>
        )
    }
)
