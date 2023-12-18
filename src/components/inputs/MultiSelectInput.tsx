import {
    Checkbox,
    ListItemText,
    MenuItem,
    Select,
    SelectProps,
} from '@mui/material'
import { useState } from 'react'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper } from '.'

interface IMultiselectInputProps extends SelectProps<(string | number)[]> {
    label: React.ReactNode
    options: LabelWithValue<string | number>[]
    updateParams?: boolean
}
export function MultiSelectInputV2({
    label,
    options,
    updateParams = false,
    value,
    ...props
}: IMultiselectInputProps) {
    const [selectedOptions, setSelectedOptions] = useState<(string | number)[]>(
        []
    )

    return (
        <InputWrapper label={label}>
            <Select<(string | number)[]>
                sx={{
                    backgroundColor: 'background.paper',
                    borderRadius: 4,
                }}
                multiple
                onChange={(event) => {
                    setSelectedOptions(
                        typeof event.target.value === 'string'
                            ? event.target.value.split(',')
                            : (event.target.value as (string | number)[])
                    )
                }}
                value={value !== undefined ? value : selectedOptions}
                {...props}
                renderValue={(selected) =>
                    options
                        .filter((opt) => selected.includes(opt.value))
                        .map((opt) => opt.label)
                        .join(', ')
                }
                defaultValue={[]}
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
                                    : selectedOptions.indexOf(option?.label) >
                                      -1
                            }
                        />
                        <ListItemText primary={option?.label} />
                    </MenuItem>
                ))}
            </Select>
        </InputWrapper>
    )
}
