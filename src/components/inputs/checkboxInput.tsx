import { Checkbox, CheckboxProps, FormControlLabel } from '@mui/material'
import { useController, useFormContext } from 'react-hook-form'
import { InputWrapper } from '.'

interface ICheckBoxInputProps extends CheckboxProps {
    name: string
    label: React.ReactNode
}

export const CheckboxInput = ({
    name,
    label,
    ...checkboxProps
}: ICheckBoxInputProps) => {
    const { control, register } = useFormContext()
    const {
        fieldState: { error },
    } = useController({ name, control })
    return (
        <InputWrapper error={!!error} helperText={error?.message}>
            <FormControlLabel
                label={label}
                control={<Checkbox {...checkboxProps} />}
                {...register(name)}
            />
        </InputWrapper>
    )
}
