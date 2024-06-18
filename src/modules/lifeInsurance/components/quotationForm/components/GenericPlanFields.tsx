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
    let finalFieldType = fieldType
    if (
        fieldType === 'dropdown' &&
        options?.length === 1 &&
        options[0].label === '' &&
        options[0].fieldType !== undefined
    ) {
        finalFieldType = options[0].fieldType?.toLowerCase()
    }

    if (hidden) return
    return (
        <>
            {finalFieldType === 'dropdown' && (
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
            {finalFieldType === 'checkbox' && (
                <CheckboxInput disabled={disabled} label={label} name={name} />
            )}
            {finalFieldType === 'radio' && (
                <RadioButtons row label={label} name={name} options={options} />
            )}
            {finalFieldType === 'dob' && (
                <DateInput
                    disabled={disabled}
                    label={label}
                    name={name}
                    disableFuture
                    format="dd MMM yyyy"
                    onChange={(date) =>
                        setValue(
                            name,
                            format(date ?? new Date(), 'dd MMM yyyy')
                        )
                    }
                    slotProps={{
                        textField: {
                            InputProps: {
                                endAdornment: watch(`${name}`) ? (
                                    <Stack p={1}>
                                        <Typography fontWeight={600}>
                                            {differenceInYears(
                                                new Date(),
                                                new Date(watch(`${name}`))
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
            {finalFieldType === 'date' && (
                <DateInput disabled={disabled} label={label} name={name} />
            )}
            {finalFieldType === 'number' && (
                <TextInput
                    disabled={disabled}
                    label={label}
                    name={name}
                    type="number"
                />
            )}
            {finalFieldType === 'text' && (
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
