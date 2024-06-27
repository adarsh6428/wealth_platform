import { MenuItem, Select, SelectProps, alpha, useTheme } from '@mui/material'
import { FC } from 'react'
import {
    ControllerRenderProps,
    FieldValues,
    useController,
    useFormContext,
} from 'react-hook-form'
import { LabelWithValue } from 'src/utilities'
import { InputWrapper } from '.'

export const PLACEHOLDER_VALUE = 'supersecretdefaultvalue'
type IDropDownProps = Omit<SelectProps, 'children' | 'variant'> & {
    options?: LabelWithValue<string | number>[]
    hiddenOptions?: LabelWithValue[]
    variant?: 'light' | 'dark'
    fullwidth?: boolean
    onChangeAction?: (
        value: string | number,
        {
            onChange,
        }: {
            onChange: ControllerRenderProps<FieldValues, string>['onChange']
        }
    ) => void
}
export const DropDown: FC<IDropDownProps & { tooltip?: string }> = ({
    label,
    name = '',
    options,
    tooltip,
    placeholder,
    hiddenOptions,
    onChangeAction,
    fullWidth,
    variant = 'light',
    sx,
    ...props
}) => {
    const { control, register } = useFormContext()
    const {
        field,
        fieldState: { error },
    } = useController({ name, control })
    const theme = useTheme()
    const value = field.value || (placeholder ? PLACEHOLDER_VALUE : field.value)
    return (
        <InputWrapper
            tooltip={tooltip}
            label={label}
            error={!!error}
            helperText={error?.message}
            fullWidth
        >
            <Select
                {...register(name)}
                sx={{
                    backgroundColor:
                        variant === 'dark'
                            ? 'background.default'
                            : 'background.paper',

                    color:
                        value === PLACEHOLDER_VALUE
                            ? alpha(theme.palette.common.white, 0.5)
                            : 'common.white',
                    borderRadius: '8px',
                    ...sx,
                }}
                onChange={(e) => {
                    const { value } = e.target
                    field.onChange(value)
                    onChangeAction?.(value, { onChange: field.onChange })
                }}
                {...props}
                value={value}
            >
                {placeholder ? (
                    <MenuItem
                        sx={{
                            position: 'absolute',
                            visibility: 'hidden',
                            zIndex: -1,
                        }}
                        value={PLACEHOLDER_VALUE}
                    >
                        {placeholder}
                    </MenuItem>
                ) : null}
                {options?.map((option) => (
                    <MenuItem
                        sx={{
                            display: hiddenOptions?.some(
                                ({ value }) => value === option.value
                            )
                                ? 'none'
                                : 'flex',
                            backgroundColor: 'primary.dark',
                        }}
                        disabled={option?.disabled}
                        key={option.value}
                        value={option.value}
                    >
                        {option.label}
                    </MenuItem>
                ))}
            </Select>
        </InputWrapper>
    )
}
