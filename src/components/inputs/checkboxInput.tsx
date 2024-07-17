import {
    Checkbox,
    CheckboxProps,
    FormControlLabel,
    FormControlLabelProps,
} from '@mui/material'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

interface ICheckBoxInputProps extends CheckboxProps {
    name: string
    label: React.ReactNode
    formControlProps?: Omit<FormControlLabelProps, 'control' | 'label'>
}

export const CheckboxInput = ({
    name,
    label,
    formControlProps,
    ...checkboxProps
}: ICheckBoxInputProps) => {
    const { control, register } = useFormContext()
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })
    return (
        <InputWrapper error={!!error} helperText={error?.message}>
            <FormControlLabel
                label={label}
                checked={!!field.value}
                control={<Checkbox {...checkboxProps} />}
                {...register(name)}
                {...formControlProps}
            />
        </InputWrapper>
    )
}
