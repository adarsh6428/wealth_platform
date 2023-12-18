import {
    DateInput,
    DropDown,
    MultiSelectInput,
    RadioButtons,
    TextInput,
} from 'src/components'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { useProposalContext } from 'src/providers/proposal'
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
    const { pValueByControlId } = useProposalContext()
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

    const options =
        pValueByControlId?.[name]?.map((item) => ({
            label: item.Display,
            value: item.Value,
        })) ?? dummyOptions

    const placeholder = PlaceHolder ?? undefined
    const disabled = false
    if (!ControlType) return
    return (
        <>
            {fieldType === 'dropdown' && (
                <DropDown
                    disabled={!!disabled}
                    label={label}
                    name={name}
                    options={options}
                    variant="dark"
                    placeholder={placeholder}
                />
            )}
            {fieldType === 'multiseldropdown' && (
                <MultiSelectInput
                    disabled={!!disabled}
                    label={label ?? ''}
                    name={name}
                    options={options}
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
                    options={options}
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
