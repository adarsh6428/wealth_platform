import {
    FormControlLabel,
    Radio,
    RadioGroup,
    RadioGroupProps,
    styled,
} from '@mui/material'
import { forwardRef } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper, InputWrapperProps } from '.'

interface Props extends RadioGroupProps {
    options?: Array<LabelWithValue>
    name?: string
    label: InputWrapperProps['label']
}

export const RadioButtons = forwardRef(
    ({ label, name = '', options = [], ...rest }: Props, ref) => {
        const { control } = useFormContext()
        const {
            fieldState: { error },
        } = useController({ name, control })
        return (
            <InputWrapper
                label={label}
                error={!!error}
                helperText={error?.message}
            >
                <StyledRadioGroup ref={ref} {...rest}>
                    {options.map((item) => (
                        <FormControlLabel
                            className="radio-button"
                            key={String(item.value)}
                            value={item.value}
                            label={item.label}
                            control={<Radio />}
                        />
                    ))}
                </StyledRadioGroup>
            </InputWrapper>
        )
    }
)

const StyledRadioGroup = styled(RadioGroup)<RadioGroupProps>(({ theme }) => ({
    gap: theme.spacing(2),
    '.radio-button': {
        flex: 1,
        backgroundColor: theme.palette.background.default,
        margin: 0,
        padding: theme.spacing(0, 2, 0, 0),
        borderRadius: 2,
    },
}))
