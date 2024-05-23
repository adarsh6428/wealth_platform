import {
    Autocomplete,
    AutocompleteProps,
    AutocompleteValue,
    Checkbox,
    TextField,
} from '@mui/material'
import { useState } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper } from '.'

export function AutoCompleteInput<
    A extends string | number | undefined,
    B extends boolean | undefined,
    C extends boolean | undefined,
    D extends boolean | undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    E extends React.ElementType<any>,
>(
    props: Omit<AutocompleteProps<A, B, C, D, E>, 'renderInput' | 'options'> & {
        label: string
        name: string
        variant?: 'light' | 'dark'
        options?: LabelWithValue<A>[]
        placeholder?: string
        includeCheckboxes?: boolean
        onChangeAction?: (value: AutocompleteValue<A, B, C, D> | null) => void
    }
) {
    const {
        options,
        variant = 'dark',
        name = '',
        label,
        placeholder,
        includeCheckboxes,
        onChangeAction,
        ...rest
    } = props
    const { control } = useFormContext()
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })
    const [open, setOpen] = useState<boolean>(false)

    const localOptions = options?.map((option) => option?.value) as readonly A[]
    const localLabels = options?.reduce(
        (acc, option) => ({
            ...acc,
            [(option?.value as string | number) ?? '']: option?.label ?? '',
        }),
        {} as Record<string | number, string>
    )
    return (
        <InputWrapper
            label={label}
            error={!!error}
            helperText={error?.message}
            fullWidth
        >
            <Autocomplete
                open={open}
                onFocus={() => setOpen(true)}
                onBlur={() => setOpen(false)}
                onClose={() => setOpen(false)}
                sx={{
                    '& .MuiInputBase-root': {
                        backgroundColor:
                            variant === 'dark'
                                ? 'background.default'
                                : 'background.paper',
                        borderRadius: 1,
                    },
                }}
                options={localOptions}
                value={field.value}
                getOptionLabel={(option) =>
                    localLabels?.[option as string | number] ?? ''
                }
                onChange={(_, value) => {
                    field.onChange(value)
                    onChangeAction?.(value)
                }}
                renderOption={(props, option, { selected }) => (
                    <li
                        style={{
                            margin: 0,
                            padding: includeCheckboxes ? 0 : '12px',
                        }}
                        key={option}
                        {...props}
                    >
                        {includeCheckboxes && <Checkbox checked={selected} />}
                        {localLabels?.[option as string | number] ?? ''}
                    </li>
                )}
                renderInput={(params) => (
                    <TextField {...params} placeholder={placeholder} />
                )}
                componentsProps={{
                    paper: {
                        elevation: 10,
                        sx: { backgroundColor: 'primary.dark' },
                    },
                    clearIndicator: {
                        onClick: () => {
                            field.onChange(null)
                            onChangeAction?.(null)
                            setOpen(true)
                        },
                    },
                }}
                {...rest}
            />
        </InputWrapper>
    )
}
