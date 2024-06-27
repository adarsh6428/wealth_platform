import { useFormContext } from 'react-hook-form'
import { DateInput, DropDown, RadioButtons, TextInput } from 'src/components'
import { LabelWithValue } from 'src/utilities'

export const DrawInput = ({
    type,
    label,
    options,
    fieldName,
    required,
    handleFieldOnChange,
}: {
    type: 'Dropdown' | 'Number' | 'DOB' | 'Text' | 'YesNo'
    label: string
    options?: LabelWithValue<string>[]
    fieldName: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    handleFieldOnChange: (selectedOptionId: any) => void
    required?: boolean
}) => {
    const { register, watch } = useFormContext()
    // console.log(watch(fieldName))
    // console.log( fieldName)
    return (
        <>
            {type === 'Dropdown' && (
                // <AutoCompleteInput
                //     variant="dark"
                //     options={options}
                //     placeholder={label}
                //     label={label}
                //     limitTags={1}
                //     clearIcon
                //     // {...register(fieldName, {
                //     //     required: {
                //     //         value: required ?? false,
                //     //         message: `${label} is required`,
                //     //     },
                //     // })}
                //     // onChange={}
                //     name={fieldName}
                // />
                <DropDown
                    variant="dark"
                    options={options}
                    placeholder={label}
                    // IsMandatory is not used
                    {...register(fieldName, {
                        required: {
                            value: required ?? false,
                            message: `${label} is required`,
                        },
                    })}
                    onChangeAction={(e) => handleFieldOnChange(fieldName)}
                    name={fieldName}
                    label={label}
                />
            )}

            {type === 'Number' && (
                <TextInput
                    {...register(fieldName, {
                        required: {
                            value: required ?? false,
                            message: `${label} is required`,
                        },
                    })}
                    // name={fieldName}
                    type="number"
                    variant="dark"
                    label={label}
                    placeholder={label}
                />
            )}

            {type === 'DOB' && (
                <DateInput
                    // {...register(fieldName, {
                    //     required: {
                    //         value: required ?? false,
                    //         message: `${label} is required`,
                    //     },
                    // })}
                    // name={fieldName}
                    variant="dark"
                    label={label}
                    placeholder={label}
                />
            )}

            {type === 'Text' && (
                <TextInput
                    {...register(fieldName, {
                        required: {
                            value: required ?? false,
                            message: `${label} is required`,
                        },
                    })}
                    // name={fieldName}
                    variant="dark"
                    label={label}
                    placeholder={label}
                />
            )}

            {/* // TODO: Radio Type */}

            {type === 'YesNo' && (
                <RadioButtons
                    // {...register(fieldName, {
                    //     required: {
                    //         value: required ?? false,
                    //         message: `${label} is required`,
                    //     },
                    // })}
                    name={fieldName}
                    label={label}
                    variant="dark"
                    options={[
                        {
                            label: 'Yes',
                            value: 'Y',
                        },
                        {
                            label: 'No',
                            value: 'N',
                        },
                    ]}
                    sx={{
                        flexDirection: 'row',
                        gap: 2,
                        '& .radio-button': {
                            borderRadius: 2,
                        },
                        // p: 1,
                    }}
                />
            )}
        </>
    )
}
