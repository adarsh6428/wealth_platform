import {
    Divider,
    FormControlLabel,
    Radio,
    RadioGroup,
    RadioGroupProps,
    styled,
} from '@mui/material'
import { clsx } from 'clsx'
import { FC, Fragment } from 'react'
import { useController, useFormContext } from 'react-hook-form'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper, InputWrapperProps } from '.'

interface Props extends RadioGroupProps {
    options?: Array<LabelWithValue>
    name?: string
    variant?: 'light' | 'dark'
    divider?: boolean
    label: InputWrapperProps['label']
    tooltip?: string
    disabled?: boolean
}

export const RadioButtons: FC<Props> = ({
    label,
    name = '',
    divider,
    variant = 'dark',
    options = [],
    tooltip,
    disabled = false,
    ...rest
}) => {
    const { control, register, setValue } = useFormContext()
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
            <StyledRadioGroup
                name={name}
                onBlur={field.onBlur}
                value={field.value ?? null}
                onChange={(e, v) => {
                    if (disabled) return
                    field.onChange(v)
                    // setValue(name, v)
                }}
                {...rest}
            >
                {options.map((item, index) => (
                    <Fragment key={String(item.value)}>
                        {index !== 0 && divider && <Divider />}
                        <FormControlLabel
                            className={clsx('radio-button', {
                                dark: variant === 'light',
                            })}
                            value={item.value}
                            label={item.label}
                            control={<Radio color="info" />}
                        />
                    </Fragment>
                ))}
            </StyledRadioGroup>
        </InputWrapper>
    )
}

export const StyledRadioGroup = styled(RadioGroup)<RadioGroupProps>(
    ({ theme }) => ({
        gap: theme.spacing(2),
        backgroundColor: theme.palette.background.paper,
        // padding: theme.spacing(1, 1.5),
        borderRadius: theme.spacing(3),
        '.radio-button': {
            flex: 1,
            backgroundColor: theme.palette.background.default,
            '&.dark': {
                backgroundColor: 'transparent',
            },
            margin: 0,
            padding: theme.spacing(0, 2, 0, 0),
            borderRadius: 8,
            '& checked': {
                color: '#1CC7F4',
            },
        },
    })
)
