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
    if (hidden) return
    return (
        <>
            {fieldType === 'dropdown' && (
                <DropDown
                    // placeholder="Select an option"
                    disabled={disabled}
                    label={label}
                    name={name}
                    options={options}
                    onChange={onChange}
                    variant="dark"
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
                    name={name}
                    disableFuture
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
