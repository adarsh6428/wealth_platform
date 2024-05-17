import { SelectChangeEvent } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import {
    DateInput,
    DropDown,
    MultiSelectInputV2,
    RadioButtons,
    TextInput,
} from 'src/components'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { useProposalContext } from 'src/providers/proposal'
import { ILocalPForm } from 'src/providers/proposal/types'
import { ArrayElement } from 'src/utilities'
import { FieldTypeMap } from '../constant'

const dummyOptions = [
    {
        label: 'No Options',
        value: 'Y',
    },
    {
        label: 'No options for it',
        value: 'N',
    },
]

export const GenericProposalField = (props: ILocalPForm) => {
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
        onChange,
        Keyword,
    } = props
    const fieldType = ControlType?.toLowerCase() as Lowercase<
        ArrayElement<typeof FieldTypeMap>
    >

    const form = useFormContext()
    const options =
        pValueByControlId?.[name]
            ?.filter((item) => item.show !== false)
            .map((item) => ({
                label: item.Display,
                value: item.Value,
            })) ?? []

    const getLabel = () => {
        if (!ShowCaption) return ''
        if (RequiredFieldCondition) {
            return `${Caption} *`
        }
        return Caption ?? ''
    }
    const label = getLabel()

    const placeholder = PlaceHolder ?? undefined
    const disabled = EnableCondition === 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleChange = (e: any) => {
        form.register(name).onChange(e)
        if (fieldType === 'radio') {
            form.setValue(name, e.target.value) // Radio buttons checked
        }
        onChange(e)
    }
    const handleMultiSelectChange = (
        e: SelectChangeEvent<(string | number)[]>
    ) => {
        const value =
            typeof e.target.value !== 'string' ? e.target.value.join(',') : ''
        form.setValue(name, value)
        onChange(e)
    }
    if (!ControlType || VisibleCondition === 0) return
    if (
        ['dropdown', 'multiseldropdown', 'radio'].includes(fieldType) &&
        !options?.length &&
        !RequiredFieldCondition
    )
        return
    return (
        <>
            {fieldType === 'dropdown' && (
                <DropDown
                    disabled={!!disabled}
                    label={label + props.ControlId}
                    name={name}
                    options={options?.length ? options : dummyOptions}
                    variant="dark"
                    placeholder={placeholder}
                    onChange={handleChange}
                />
            )}
            {fieldType === 'multiseldropdown' && (
                <MultiSelectInputV2
                    disabled={!!disabled}
                    label={(label ?? '') + props.ControlId}
                    name={name}
                    options={options?.length ? options : dummyOptions}
                    placeholder={placeholder}
                    onChange={handleMultiSelectChange}
                />
            )}
            {fieldType === 'checkbox' && (
                <CheckboxInput
                    disabled={!!disabled}
                    label={label + props.ControlId}
                    name={name}
                    onChange={handleChange}
                />
            )}
            {fieldType === 'radio' && (
                <RadioButtons
                    row
                    label={label + props.ControlId}
                    name={name}
                    options={options?.length ? options : dummyOptions}
                    onChange={handleChange}
                />
            )}
            {fieldType === 'dob' && (
                <DateInput
                    disabled={!!disabled}
                    label={label + props.ControlId}
                    name={name}
                    disableFuture
                />
            )}
            {fieldType === 'date' && (
                <DateInput
                    placeholder={placeholder}
                    disabled={!!disabled}
                    label={label + props.ControlId}
                    name={name}
                />
            )}
            {fieldType === 'time' && (
                <DateInput
                    placeholder={placeholder}
                    disabled={!!disabled}
                    label={label + props.ControlId}
                    name={name}
                />
            )}
            {fieldType === 'text' && Keyword === 'number' && (
                <TextInput
                    placeholder={placeholder}
                    disabled={!!disabled}
                    label={label + props.ControlId}
                    name={name}
                    type="number"
                    // onChange={handleChange}
                    onBlur={(e) => {
                        form.register(name).onBlur?.(e)
                        onChange()
                    }}
                />
            )}
            {fieldType === 'mobile' && (
                <TextInput
                    placeholder={placeholder}
                    disabled={!!disabled}
                    label={label + props.ControlId}
                    name={name}
                    type="number"
                    // onChange={handleChange}
                    onBlur={(e) => {
                        form.register(name).onBlur?.(e)
                        onChange()
                    }}
                />
            )}
            {fieldType === 'text' && Keyword !== 'number' && (
                <TextInput
                    placeholder={placeholder}
                    disabled={!!disabled}
                    label={label + props.ControlId}
                    name={name}
                    type="text"
                    // onChange={handleChange}
                    onBlur={(e) => {
                        form.register(name).onBlur?.(e)
                        onChange()
                    }}
                />
            )}
            {/* {fieldType === 'repeater' && <Repeater {...props} />} */}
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

// const dummyOptions = [
//     {
//         label: 'Yes',
//         value: 'Y',
//     },
//     {
//         label: 'No',
//         value: 'N',
//     },
// ]
