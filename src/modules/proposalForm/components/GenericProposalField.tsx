import { Grid, SelectChangeEvent } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import {
    DateInput,
    DropDown,
    MultiSelectInputV2,
    RadioButtons,
    TextInput,
} from 'src/components'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { DocumentCard } from 'src/modules/uploadDocument/components/DocumentCard'
import { useProposalContext } from 'src/providers/proposal'
import { ILocalPForm } from 'src/providers/proposal/types'
import { ArrayElement } from 'src/utilities'
import { FieldTypeMap } from '../constant'

const GET_FIELD_WIDTH_PARAMS = (FieldSize: ILocalPForm['FieldSize']) => {
    switch (FieldSize) {
        case 1:
            return { xs: 12, md: 3, lg: 3 }
        case 2:
            return { xs: 12, md: 6, lg: 6 }
        case 3:
            return { xs: 12, md: 9, lg: 9 }
        case 4:
            return { xs: 12, md: 12, lg: 12 }
        case 5:
            return { xs: 12, md: 4, lg: 4 }
        case 6:
            return { xs: 12, md: 8, lg: 8 }
        default:
            return { xs: 12, md: 12, lg: 12 }
    }
}

export const GenericProposalField = (props: ILocalPForm) => {
    const { pValueOptionsByControlId } = useProposalContext()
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
        pValueOptionsByControlId?.[name]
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

    const fieldWithParams = GET_FIELD_WIDTH_PARAMS(props.FieldSize)
    return (
        <Grid
            container
            item
            xs={fieldWithParams.xs}
            md={fieldWithParams.md}
            lg={fieldWithParams.lg}
        >
            {/* <Typography variant="body2">{`(${name} + ${ControlType})`}</Typography> */}
            {fieldType === 'dropdown' && (
                <DropDown
                    disabled={!!disabled}
                    label={label}
                    name={name}
                    options={options?.length ? options : []}
                    variant="dark"
                    placeholder={placeholder}
                    onChange={handleChange}
                />
            )}
            {fieldType === 'multiseldropdown' && (
                <MultiSelectInputV2
                    disabled={!!disabled}
                    label={label ?? ''}
                    name={name}
                    options={options?.length ? options : []}
                    placeholder={placeholder}
                    onChange={handleMultiSelectChange}
                />
            )}
            {fieldType === 'checkbox' && (
                <CheckboxInput
                    disabled={!!disabled}
                    label={label}
                    name={name}
                    onChange={handleChange}
                />
            )}
            {fieldType === 'radio' && (
                <RadioButtons
                    row
                    label={label}
                    name={name}
                    options={options?.length ? options : []}
                    onChange={handleChange}
                    disabled={!!disabled}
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
            {fieldType === 'text' && Keyword === 'number' && (
                <TextInput
                    placeholder={placeholder}
                    disabled={!!disabled}
                    label={label}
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
                    label={label}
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
                    label={label}
                    name={name}
                    type="text"
                    // onChange={handleChange}
                    onBlur={(e) => {
                        form.register(name).onBlur?.(e)
                        onChange()
                    }}
                />
            )}
            {fieldType === 'fileupload' && <DocumentCard field={props} />}
            {/* {fieldType === 'repeater' && <Repeater {...props} />} */}
            {/* {fieldType === 'number' && (
                    <TextInput
                        disabled={!!disabled}
                        label={label}
                        name={name}
                        type="number"
                    />
                )} */}
        </Grid>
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
