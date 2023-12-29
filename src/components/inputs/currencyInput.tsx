import {
    FormControlProps,
    OutlinedInput,
    OutlinedInputProps,
} from '@mui/material'
import { FC } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { useCountryContext } from 'src/providers'
import { numberRegex } from 'src/utilities'
import { InputWrapper } from '.'

export const CurrencyInput: FC<
    OutlinedInputProps & {
        variant?: 'light' | 'dark'
        tooltip?: string
        formControlProps?: Omit<FormControlProps, 'children'>
    }
> = ({
    label,
    name = '',
    variant = 'dark',
    tooltip,
    formControlProps,
    ...props
}) => {
    const { control, register, setValue } = useFormContext()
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
            formControlProps={formControlProps}
        >
            <OutlinedInput
                sx={{
                    backgroundColor:
                        variant === 'dark'
                            ? 'background.default'
                            : 'background.paper',
                }}
                type="text"
                {...register(name)}
                inputProps={{
                    inputMode: 'numeric',
                }}
                onChange={(e) => {
                    if (
                        e.target.value === '' ||
                        e.target.value.match(numberRegex)
                    ) {
                        if (e.target.value !== '') {
                            return setValue(
                                name,
                                Math.abs(Number(e.target.value))
                            )
                        }
                        return setValue(name, e.target.value)
                    }
                    return field.value
                }}
                value={field.value}
                startAdornment={Icon || null}
                {...props}
            />
        </InputWrapper>
    )
}
