import { DatePicker, DatePickerProps } from '@mui/x-date-pickers'
import { forwardRef } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

type TDateInputProps = DatePickerProps<Date> & {
    name?: string
    fullWidth?: boolean
}
export const DateInput = forwardRef<HTMLDivElement, TDateInputProps>(
    ({ label, fullWidth, name = '', ...props }, ref) => {
        const { control } = useFormContext()
        const {
            field,
            fieldState: { error },
        } = useController({ name, control })

        return (
            <InputWrapper
                fullWidth={!!fullWidth}
                label={label}
                error={!!error}
                helperText={error?.message}
            >
                <DatePicker
                    format="dd/MM/yyyy"
                    value={field.value}
                    onChange={(date) => {
                        field.onChange(date)
                    }}
                    ref={ref}
                    {...props}
                />
            </InputWrapper>
        )
    }
)
