import { DateInput, DropDown, RadioButtons, TextInput } from 'src/components'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { IPForm } from 'src/providers/proposal/types'
import { ArrayElement } from 'src/utilities'

export const FieldTypeMap = [
    'CheckBox',
    'Date',
    'DOB',
    'Dropdown',
    'Label',
    'Mobile',
    'MultiSelDropdown',
    'Radio',
    'Text',
    'Time',
    'Repeater',
    'RepeaterInGroup',
] as const

export const GenericProposalField = (props: IPForm) => {
    const {
        ControlType,
        VisibleCondition,
        ControlId: name,
        Caption: label,
        PlaceHolder,
    } = props
    const fieldType = ControlType?.toLowerCase() as Lowercase<
        ArrayElement<typeof FieldTypeMap>
    >

    const placeholder = PlaceHolder ?? undefined
    const disabled = false
    if (!ControlType) return
    return (
        <>
            {fieldType === 'dropdown' && (
                <DropDown
                    // placeholder="Select an option"
                    disabled={!!disabled}
                    label={label}
                    name={name}
                    options={dummyOptions}
                    // onChange={onChange}
                    variant="dark"
                    placeholder={placeholder}
                />
            )}
            {fieldType === 'checkbox' && (
                <CheckboxInput
                    disabled={!!disabled}
                    label={label}
                    name={name}
                />
            )}
            {fieldType === 'radio' && (
                <RadioButtons
                    row
                    label={label}
                    name={name}
                    options={dummyOptions}
                    placeholder={placeholder}
                />
            )}
            {fieldType === 'dob' && (
                <DateInput
                    disabled={!!disabled}
                    label={label}
                    name={name}
                    disableFuture
                />
            )}
            {fieldType === 'date' && (
                <DateInput
                    placeholder={placeholder}
                    disabled={!!disabled}
                    label={label}
                    name={name}
                />
            )}
            {fieldType === 'time' && (
                <DateInput
                    placeholder={placeholder}
                    disabled={!!disabled}
                    label={label}
                    name={name}
                />
            )}
            {fieldType === 'text' && (
                <TextInput
                    placeholder={placeholder}
                    disabled={!!disabled}
                    label={label}
                    name={name}
                    type="text"
                />
            )}
            {/* {fieldType === 'number' && (
                    <TextInput
                        disabled={!!disabled}
                        label={label}
                        name={name}
                        type="number"
                    />
                )} */}
        </>
    )
}

const dummyOptions = [
    {
        label: 'Yes',
        value: 'Y',
    },
    {
        label: 'No',
        value: 'N',
    },
]
