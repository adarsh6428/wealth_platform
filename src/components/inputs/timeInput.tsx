import { TimePicker, TimePickerProps } from '@mui/x-date-pickers'
import { FC } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

type TTimeInputProps = TimePickerProps<Date> & {
    name?: string
    fullWidth?: boolean
    placeholder?: string
    variant?: 'light' | 'dark'
    tooltip?: string
}
export const TimeInput: FC<TTimeInputProps> = ({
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
            <TimePicker
                format="hh:mm aa"
                value={field.value}
                {...register(name)}
                onChange={(time) => {
                    field.onChange(time)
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
