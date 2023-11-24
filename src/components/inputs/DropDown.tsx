import { MenuItem, Select, SelectProps } from '@mui/material'
import { FC } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper } from '.'

type IDropDownProps = Omit<SelectProps, 'children' | 'variant'> & {
    options?: LabelWithValue<string | number>[]
    hiddenOptions?: LabelWithValue[]
    variant?: 'light' | 'dark'
}
export const DropDown: FC<IDropDownProps & { tooltip?: string }> = ({
    label,
    name = '',
    options,
    tooltip,
    hiddenOptions,
    variant = 'light',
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
            label={label}
            error={!!error}
            helperText={error?.message}
        >
            <Select
                {...register(name)}
                sx={{
                    backgroundColor:
                        variant === 'dark'
                            ? 'background.default'
                            : 'background.paper',
                }}
                {...props}
                value={field.value}
            >
                {options?.map((option) => (
                    <MenuItem
                        sx={{
                            display: hiddenOptions?.some(
                                ({ value }) => value === option.value
                            )
                                ? 'none'
                                : 'flex',
                        }}
                        key={option.value}
                        value={option.value}
                    >
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
        </InputWrapper>
    )
}
