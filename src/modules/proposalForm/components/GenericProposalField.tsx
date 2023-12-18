import {
    DateInput,
    DropDown,
    MultiSelectInputV2,
    RadioButtons,
    TextInput,
} from 'src/components'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { useProposalContext } from 'src/providers/proposal'
import { IPForm } from 'src/providers/proposal/types'
import { ArrayElement } from 'src/utilities'
import { FieldTypeMap } from '../constant'

export const GenericProposalField = (props: IPForm) => {
    const { pValueByControlId } = useProposalContext()
    const {
        ControlType,
        VisibleCondition,
        ControlId: name,
        Caption,
        PlaceHolder,
        RequiredFieldCondition,
        EnableCondition,
        ShowCaption,
    } = props
    const fieldType = ControlType?.toLowerCase() as Lowercase<
        ArrayElement<typeof FieldTypeMap>
    >

    const options =
        pValueByControlId?.[name]?.map((item) => ({
            label: item.Display,
            value: item.Value,
        })) ?? dummyOptions

    const getLabel = () => {
        if (!ShowCaption) return ''
        if (RequiredFieldCondition === 1) {
            return `${Caption} *`
        }
        return Caption ?? ''
    }
    const label = getLabel()

    const placeholder = PlaceHolder ?? undefined
    const disabled = EnableCondition === 0
    if (!ControlType || VisibleCondition === 0) return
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
                <MultiSelectInputV2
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
