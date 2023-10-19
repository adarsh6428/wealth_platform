import { OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { useCountryContext } from 'src/providers'
import { InputWrapper } from '.'

export const CurrencyInput: FC<
    OutlinedInputProps & {
        variant?: 'light' | 'dark'
        tooltip?: string
    }
> = ({ label, name = '', variant = 'dark', tooltip, ...props }) => {
    const { control, register } = useFormContext()
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })
    const { Icon } = useCountryContext()

    return (
        <InputWrapper
            tooltip={tooltip}
            label={label}
            error={!!error}
            helperText={error?.message}
        >
            <OutlinedInput
                sx={{
                    backgroundColor:
                        variant === 'dark'
                            ? 'background.default'
                            : 'background.paper',
                }}
                type="number"
                {...register(name, {
                    setValueAs: (value) => {
                        if (value === '') {
                            return 0
                        }
                        if (!!value && value[0] === '0') return value.slice(1)
                        return Number(value)
                    },
                })}
                value={field.value < 0 ? '' : field.value}
                startAdornment={Icon || null}
                {...props}
            />
        </InputWrapper>
    )
}
