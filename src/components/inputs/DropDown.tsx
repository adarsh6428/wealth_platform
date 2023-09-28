import { MenuItem, Select, SelectProps } from '@mui/material'
import { forwardRef } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper } from '.'

type IDropDownProps = Omit<SelectProps, 'children'> & {
    options?: LabelWithValue<string>[]
}
export const DropDown = forwardRef<SelectProps['ref'], IDropDownProps>(
    ({ label, name = '', options, ...props }, ref) => {
        const { control, register } = useFormContext()
        const {
            fieldState: { error },
        } = useController({ name, control })
        return (
            <InputWrapper
                label={label}
                error={!!error}
                helperText={error?.message}
            >
                <Select {...register(name)} ref={ref} {...props}>
                    {options?.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
            </InputWrapper>
        )
    }
)
