import {
    FormControl,
    FormHelperText,
    OutlinedInput,
    OutlinedInputProps,
    Typography,
} from '@mui/material'
import { FC, forwardRef, useState } from 'react'
import { UseControllerProps, useController } from 'react-hook-form'
import { maskString } from 'src/utilities'

type ITextInputProps = OutlinedInputProps &
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Pick<UseControllerProps<any>, 'control'> & {
        masked?: boolean
        maskChar?: Parameters<typeof maskString>[2]
    }
export const TextInput: FC<ITextInputProps> = forwardRef(
    ({ control, label, onBlur, ...props }, ref) => {
        const [isInputFocused, setIsInputFocused] = useState(false)
        const {
            field,
            fieldState: { error },
        } = useController({ name: props?.name ?? '', control })

        return (
            <FormControl fullWidth={props?.fullWidth} error={!!error}>
                <Typography
                    color={error ? 'error.main' : props?.color}
                    className="label"
                    textTransform="initial"
                    variant="overline"
                    lineHeight={1.5}
                    component="label"
                >
                    {label}
                </Typography>

                <OutlinedInput
                    onBlur={(e) => {
                        onBlur?.(e)
                        setIsInputFocused(false)
                    }}
                    onFocus={() => setIsInputFocused(true)}
                    ref={ref}
                    value={
                        !isInputFocused && props?.masked
                            ? maskString(field.value)
                            : field?.value ?? ''
                    }
                    {...props}
                />
                <FormHelperText>{error?.message}</FormHelperText>
            </FormControl>
        )
    }
)
