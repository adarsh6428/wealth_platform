import {
    Checkbox,
    ListItemText,
    MenuItem,
    Select,
    SelectProps,
    alpha,
    useTheme,
} from '@mui/material'
import { useController, useFormContext } from 'react-hook-form'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper } from '.'

interface IMultiselectInputProps
    extends Omit<SelectProps<(string | number)[]>, 'variant'> {
    label: React.ReactNode
    options: LabelWithValue<string | number>[]
    name: string
    variant?: 'light' | 'dark'
}
export function MultiSelectInputV2({
    label,
    options,
    placeholder,
    name,
    variant = 'dark',
    ...props
}: IMultiselectInputProps) {
    const { control, register, setValue } = useFormContext()
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })
    const fieldValue = Array.isArray(field.value)
        ? field.value
        : field.value.split(',')
    const value =
        fieldValue || (placeholder ? 'supersecretdefaultvalue' : fieldValue)
    const theme = useTheme()

    return (
        <InputWrapper label={label} error={!!error} helperText={error?.message}>
            <Select<(string | number)[]>
                sx={{
                    backgroundColor:
                        variant === 'dark'
                            ? 'background.default'
                            : 'background.paper',

                    color:
                        value === 'supersecretdefaultvalue'
                            ? alpha(theme.palette.common.white, 0.5)
                            : 'common.white',
                }}
                multiple
                {...register(name)}
                onChange={(e) =>
                    setValue(
                        name,
                        typeof e.target.value !== 'string'
                            ? e.target.value.join(',')
                            : []
                    )
                }
                value={value}
                renderValue={(selected) =>
                    options
                        .filter((opt) => selected.includes(opt.value))
                        .map((opt) => opt.label)
                        .join(', ')
                }
                {...props}
            >
                {options?.map((option, optionIndex) => (
                    <MenuItem
                        divider={optionIndex !== options.length - 1}
                        sx={{
                            marginX: 2,
                            padding: 0,
                        }}
                        key={option?.value}
                        value={option?.value}
                    >
                        <Checkbox
                            sx={{ paddingLeft: 0 }}
                            checked={
                                value !== undefined && value !== ''
                                    ? value.includes(option.value)
                                    : false
                            }
                        />
                        <ListItemText primary={option?.label} />
                    </MenuItem>
                ))}
            </Select>
        </InputWrapper>
    )
}
