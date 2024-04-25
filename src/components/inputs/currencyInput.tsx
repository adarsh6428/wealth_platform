import {
    FormControlProps,
    OutlinedInput,
    OutlinedInputProps,
    Typography,
} from '@mui/material'
import { FC } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { useCountryContext } from 'src/providers'
import { getDecimalRegex, numberRegex } from 'src/utilities'
import { InputWrapper } from '.'

export const CurrencyInput: FC<
    OutlinedInputProps & {
        variant?: 'light' | 'dark'
        tooltip?: string
        inWords?: boolean
        formControlProps?: Omit<FormControlProps, 'children'>
        onChangeAction?: (value: string | number) => void
        allowDecimal?: boolean
        decimalPlaces?: number
    }
> = ({
    label,
    name = '',
    variant = 'dark',
    tooltip,
    inWords,
    formControlProps,
    inputProps,
    onChangeAction,
    allowDecimal,
    decimalPlaces,
    ...props
}) => {
    const { control, register, setValue } = useFormContext()
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })
    const { Icon, currencyToWords } = useCountryContext()
    const currencyInWords = currencyToWords.convert(Number(field.value || 0))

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
                {...register(name)}
                inputProps={{
                    inputMode: 'numeric',
                    maxLength: 15,
                    ...inputProps,
                }}
                onChange={(e) => {
                    if (!e.target.value) {
                        field.onChange(e.target.value)
                        onChangeAction?.(e.target.value)
                        return
                    }
                    if (
                        allowDecimal &&
                        getDecimalRegex(decimalPlaces).test(e.target.value)
                    ) {
                        field.onChange(e.target.value)
                        onChangeAction?.(e.target.value)
                        return
                    }
                    if (!allowDecimal && numberRegex.test(e.target.value)) {
                        field.onChange(Math.abs(Number(e.target.value)))
                        onChangeAction?.(Math.abs(Number(e.target.value)))
                        return
                    }
                    field.onChange(field.value)
                    setValue(name, field.value)
                    onChangeAction?.(field.value)
                }}
                value={field.value}
                startAdornment={Icon || null}
                {...props}
                type="text"
            />
            {inWords && !!field.value && (
                <Typography mt={0.5} variant="caption">
                    {currencyInWords}
                </Typography>
            )}
        </InputWrapper>
    )
}
