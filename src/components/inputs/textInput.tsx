import { OutlinedInput, OutlinedInputProps } from '@mui/material'
import { FC, useState } from 'react'
import {
    ControllerRenderProps,
    FieldValues,
    useController,
    useFormContext,
} from 'react-hook-form'
import {
    addressInputLineRegex,
    alphaNumericRegex,
    alphabetsRegex,
    alphabetsnospaceRegex,
    getDecimalRegex,
    maskString,
    numberRegex,
} from 'src/utilities'
import { InputWrapper, InputWrapperProps } from '.'

type ITextInputProps = OutlinedInputProps & {
    masked?: boolean
    uppercaseOnly?: boolean
    maskChar?: Parameters<typeof maskString>[2]
    variant?: 'light' | 'dark'
    tooltip?: InputWrapperProps['tooltip']
    maxLength?: number
    alphabetsOnly?: boolean
    alphabetsnospaceOnly?: boolean
    addressInput?: boolean
    formControlProps?: InputWrapperProps['formControlProps']
    fullWidth?: boolean
    onChangeAction?: (
        value: string | number,
        {
            onChange,
        }: {
            onChange: ControllerRenderProps<FieldValues, string>['onChange']
        }
    ) => void
    alphaNumericOnly?: boolean
    allowDecimal?: boolean
    decimalPlaces?: number
}
export const TextInput: FC<ITextInputProps> = ({
    label,
    name = '',
    uppercaseOnly,
    variant = 'dark',
    tooltip,
    maxLength,
    formControlProps,
    fullWidth,
    type,
    onChangeAction,
    alphabetsOnly = false,
    alphabetsnospaceOnly = false,
    alphaNumericOnly = false,
    addressInput = false,
    allowDecimal,
    decimalPlaces,
    ...props
}) => {
    const [isInputFocused, setIsInputFocused] = useState(false)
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
            formControlProps={formControlProps}
            fullWidth
        >
            <OutlinedInput
                {...register(name, {
                    setValueAs: (value) =>
                        uppercaseOnly ? value?.toUpperCase() : value,
                })}
                sx={{
                    backgroundColor:
                        variant === 'dark'
                            ? 'background.default'
                            : 'background.paper',
                    fontSize: 16,
                    fontWeight: 400,
                    borderRadius: '8px',
                }}
                onBlur={(e) => {
                    register(name).onBlur?.(e)
                    setIsInputFocused(false)
                }}
                onFocus={() => setIsInputFocused(true)}
                value={
                    !isInputFocused && props?.masked
                        ? maskString(field.value)
                        : field?.value ?? ''
                }
                onChange={(e) => {
                    let value = e.target.value.trimStart()

                    if (
                        type === 'number' &&
                        (allowDecimal
                            ? !getDecimalRegex(decimalPlaces).test(value)
                            : !numberRegex.test(value)) &&
                        value !== ''
                    ) {
                        field.onChange(field.value)
                        onChangeAction?.(field.value, {
                            onChange: field.onChange,
                        })
                        return
                    }
                    if (maxLength && e.target.value.length >= maxLength) {
                        value = value.slice(0, maxLength)
                    }
                    if (uppercaseOnly) {
                        value = value.toUpperCase()
                    }
                    if (alphabetsOnly) {
                        value = value.replace(alphabetsRegex, '')
                    }
                    if (alphabetsnospaceOnly) {
                        value = value.replace(alphabetsnospaceRegex, '')
                    }
                    if (alphaNumericOnly) {
                        value = value.replace(alphaNumericRegex, '')
                    }
                    if (addressInput) {
                        value = value.replace(addressInputLineRegex, '')
                    }
                    field.onChange(value)
                    onChangeAction?.(value, { onChange: field.onChange })
                }}
                inputProps={{
                    maxLength,
                    inputMode: type === 'number' ? 'numeric' : 'text',
                }}
                type="text"
                {...props}
            />
        </InputWrapper>
    )
}
