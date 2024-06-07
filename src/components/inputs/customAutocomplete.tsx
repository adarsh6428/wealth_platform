import { Search } from '@mui/icons-material'
import {
    Autocomplete,
    AutocompleteProps,
    Checkbox,
    Divider,
    Stack,
    TextField,
} from '@mui/material'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper } from '.'

export function CustomAutoComplete<
    A extends LabelWithValue | undefined,
    B extends boolean | undefined,
    C extends boolean | undefined,
    D extends boolean | undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    E extends React.ElementType<any>,
>(
    props: Omit<AutocompleteProps<A, B, C, D, E>, 'renderInput'> & {
        label: string
        updateParams?: boolean
    }
) {
    return (
        <InputWrapper label={props.label}>
            <Autocomplete
                sx={{
                    '& .MuiInputBase-root': {
                        backgroundColor: 'background.paper',
                        borderRadius: 4,
                    },

                    '& .MuiAutocomplete-popupIndicator': {
                        transform: 'none',
                    },
                }}
                {...props}
                popupIcon={<Search />}
                renderOption={(props, option, { selected }) => (
                    <Stack
                        direction="column"
                        justifyContent="center"
                        px={2}
                        mb={1}
                        gap={1}
                    >
                        <li style={{ margin: 0, padding: 0 }} {...props}>
                            <Checkbox checked={selected} />
                            {option?.label ?? ''}
                        </li>
                        <Divider />
                    </Stack>
                )}
                isOptionEqualToValue={(option, value) =>
                    option?.value === value?.value
                }
                renderInput={(params) => <TextField {...params} />}
            />
        </InputWrapper>
    )
}
