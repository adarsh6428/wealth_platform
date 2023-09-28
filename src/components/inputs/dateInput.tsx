import { DatePicker, DatePickerProps } from '@mui/x-date-pickers'
import { FC } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

type TDateInputProps = DatePickerProps<Date> & {
    name?: string
    fullWidth?: boolean
}
export const DateInput: FC<TDateInputProps> = ({
    label,
    fullWidth,
    name = '',
    ...props
}) => {
    const { control, register } = useFormContext()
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
                {...register(name)}
                onChange={(date) => {
                    field.onChange(date)
                }}
                {...props}
            />
        </InputWrapper>
    )
}
