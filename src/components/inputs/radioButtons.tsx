import {
    FormControlLabel,
    Radio,
    RadioGroup,
    RadioGroupProps,
    styled,
} from '@mui/material'
import { FC } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper, InputWrapperProps } from '.'

interface Props extends RadioGroupProps {
    options?: Array<LabelWithValue>
    name?: string
    label: InputWrapperProps['label']
}

export const RadioButtons: FC<Props> = ({
    label,
    name = '',
    options = [],
    ...rest
}) => {
    const { control, register, setValue } = useFormContext()
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })
    // console.log({ error, field })

    return (
        <InputWrapper label={label} error={!!error} helperText={error?.message}>
            <StyledRadioGroup value={field.value} {...rest}>
                {options.map((item) => (
                    <FormControlLabel
                        {...register(name)}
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
