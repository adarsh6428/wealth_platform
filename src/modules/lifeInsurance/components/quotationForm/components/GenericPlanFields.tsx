import { Stack, Typography } from '@mui/material'
import { differenceInYears, format } from 'date-fns'
import { useFormContext } from 'react-hook-form'
import { DateInput, DropDown, RadioButtons, TextInput } from 'src/components'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { IGenericInsuranceField } from 'src/providers/lifeInsuranceQuotation'

export const GenericPlanFields = ({
    fieldType,
    id: name,
    label,
    options,
    onChange,
    disabled,
    hidden,
}: IGenericInsuranceField) => {
    const { register, watch, setValue } = useFormContext()

    if (hidden) return
    return (
        <>
            {fieldType === 'dropdown' && (
                <DropDown
                    disabled={disabled}
                    label={label}
                    name={name}
                    options={options}
                    onChange={onChange ?? register(name).onChange}
                    variant="dark"
                    placeholder="--Select--"
                />
            )}
            {fieldType === 'checkbox' && (
                <CheckboxInput disabled={disabled} label={label} name={name} />
            )}
            {fieldType === 'radio' && (
                <RadioButtons row label={label} name={name} options={options} />
            )}
            {fieldType === 'dob' && (
                <DateInput
                    disabled={disabled}
                    label={label}
                    name={name.replace('@', '@DISPLAY_')}
                    disableFuture
                    format="dd MMM yyyy"
                    onChange={(date) => {
                        if (!date) return
                        const yearFieldName = name.replace('@', '@DISPLAY_')
                        setValue(
                            yearFieldName,
                            format(date ?? new Date(), 'dd MMM yyyy')
                        )
                        setValue(
                            name,
                            differenceInYears(
                                new Date(),
                                new Date(date)
                            ).toString()
                        )
                    }}
                    slotProps={{
                        textField: {
                            InputProps: {
                                endAdornment: watch(`${name}`) ? (
                                    <Stack p={1}>
                                        <Typography fontWeight={600}>
                                            {differenceInYears(
                                                new Date(),
                                                new Date(
                                                    watch(
                                                        `${name.replace('@', '@DISPLAY_')}`
                                                    )
                                                )
                                            ).toString()}
                                        </Typography>
                                    </Stack>
                                ) : (
                                    ''
                                ),
                            },
                        },
                    }}
                />
            )}
            {fieldType === 'date' && (
                <DateInput disabled={disabled} label={label} name={name} />
            )}
            {fieldType === 'number' && (
                <TextInput
                    disabled={disabled}
                    label={label}
                    name={name}
                    type="number"
                />
            )}
            {fieldType === 'text' && (
                <TextInput
                    disabled={disabled}
                    label={label}
                    name={name}
                    type="text"
                />
            )}
        </>
    )
}
