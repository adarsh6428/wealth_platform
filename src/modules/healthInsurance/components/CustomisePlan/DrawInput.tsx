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
    type: 'Dropdown' | 'Number' | 'DOB' | 'Text' | 'Radio' | 'YesNo'
    label: string
    options?: LabelWithValue<string>[]
    fieldName: string
    handleFieldOnChange: (selectedOptionId: string) => void
    required?: boolean
}) => {
    const { register } = useFormContext()
    return (
        <>
            {type === 'Dropdown' && (
                <DropDown
                    variant="dark"
                    options={options}
                    placeholder=""
                    // mandatory works on not using placeholder with length
                    // default value shows when use placeholder

                    {...register(fieldName, {
                        required: {
                            value: required ?? false,
                            message: `${label} is required`,
                        },
                    })}
                    onChangeAction={() => {
                        // console.log('test')
                        handleFieldOnChange(fieldName)
                    }}
                    // onChange={
                    //     handleFieldOnChange(fieldName) ??
                    //     register(fieldName).onChange
                    // }
                    // IsMandatory is not used
                    // name={fieldName}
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
                    onChangeAction={() => {
                        handleFieldOnChange(fieldName)
                    }}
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
                    name={fieldName}
                    variant="dark"
                    label={label}
                    placeholder={label}
                    onChange={() => {
                        handleFieldOnChange(fieldName)
                    }}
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
                    onChangeAction={() => {
                        handleFieldOnChange(fieldName)
                    }}
                />
            )}

            {type === 'Radio' && (
                <RadioButtons
                    {...register(fieldName, {
                        required: {
                            value: required ?? false,
                            message: `${label} is required`,
                        },
                    })}
                    label={label}
                    variant="dark"
                    options={options}
                    sx={{
                        flexDirection: 'row',
                        gap: 2,
                        '& .radio-button': {
                            borderRadius: 2,
                        },
                    }}
                />
            )}

            {type === 'YesNo' && (
                <RadioButtons
                    {...register(fieldName, {
                        required: {
                            value: required ?? false,
                            message: `${label} is required`,
                        },
                    })}
                    // name={fieldName}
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
                    // onChangeAction={() => {
                    //     handleFieldOnChange(fieldName)
                    // }}
                    sx={{
                        flexDirection: 'row',
                        gap: 2,
                        '& .radio-button': {
                            borderRadius: 2,
                        },
                    }}
                />
            )}
        </>
    )
}
