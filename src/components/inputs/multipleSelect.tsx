import {
    Checkbox,
    ListItemText,
    MenuItem,
    Select,
    SelectProps,
} from '@mui/material'
import { useCallback, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper } from '.'

interface IMultiselectInputProps extends SelectProps<(string | number)[]> {
    label: string
    options: LabelWithValue<string | number>[]
    updateParams?: boolean
}
export function MultiSelectInput({
    label,
    options,
    updateParams = false,
    value,
    ...props
}: IMultiselectInputProps) {
    const [searchParams, setSearchParams] = useSearchParams()
    const [selectedOptions, setSelectedOptions] = useState<(string | number)[]>(
        searchParams.get(label)?.split(',') || []
    )
    const updateParamsOnChange = useCallback(
        (value: string) => {
            const np = new URLSearchParams(searchParams)
            np.set(label, value)
            setSearchParams(np)
        },
        [label, searchParams, setSearchParams]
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
                    if (updateParams) {
                        updateParamsOnChange(event.target.value as string)
                    }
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
