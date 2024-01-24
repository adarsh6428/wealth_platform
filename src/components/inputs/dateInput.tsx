import { DatePicker, DatePickerProps } from '@mui/x-date-pickers'
import { FC } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

type TDateInputProps = DatePickerProps<Date> & {
    name?: string
    fullWidth?: boolean
    placeholder?: string
    variant?: 'light' | 'dark'
    tooltip?: string
}
export const DateInput: FC<TDateInputProps> = ({
    label,
    fullWidth,
    placeholder,
    variant = 'dark',
    name = '',
    tooltip,
    ...props
}) => {
    const { control, register } = useFormContext()
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })

    return (
        <InputWrapper
            tooltip={tooltip}
            fullWidth={!!fullWidth}
            label={label}
            error={!!error}
            helperText={error?.message}
        >
            <DatePicker
                format="dd/MM/yyyy"
                value={field.value ? new Date(field.value) : field.value}
                {...register(name)}
                onChange={(date) => {
                    field.onChange(date)
                }}
                slotProps={{
                    textField: {
                        placeholder,
                        InputProps: {
                            error: !!error,
                            readOnly: true,
                            sx: (theme) => ({
                                backgroundColor:
                                    variant === 'light'
                                        ? theme.palette.background.paper
                                        : theme.palette.background.default,
                                borderRadius: '8px',
                            }),
                        },
                    },
                }}
                {...props}
            />
        </InputWrapper>
    )
}
