import { useFormContext } from 'react-hook-form'
import { DateInput, DropDown, RadioButtons, TextInput } from 'src/components'
import { LabelWithValue } from 'src/utilities'

interface IDrawInput {
    type: 'Dropdown' | 'Number' | 'DOB' | 'Text' | 'Radio' | 'YesNo'
    label: string
    options?: LabelWithValue<string>[]
    fieldName: string
    handleFieldOnChange: (selectedOptionId: string) => void
    required?: boolean
}

export const DrawInput = ({
    type,
    label,
    options,
    fieldName,
    required,
    handleFieldOnChange,
}: IDrawInput) => {
    const { register } = useFormContext()

    return (
        <>
            {type === 'Dropdown' && (
                <DropDown
                    variant="dark"
                    options={options}
                    // name={fieldName}
                    placeholder={label}
                    // mandatory works on not using placeholder with length
                    // default value shows when use placeholder

                    {...register(fieldName, {
                        required: {
                            value: required ?? false,
                            message: `${label} is required`,
                        },
                    })}
                    onChange={(e) => {
                        register(fieldName).onChange(e)
                        handleFieldOnChange(fieldName)
                    }}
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
                    name={fieldName}
                    label={label}
                    variant="dark"
                    options={options}
                    onChange={(e) => {
                        // register(fieldName).onChange(e)
                        handleFieldOnChange(fieldName)
                    }}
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
                    // onChange={(e) => {
                    //     // register(fieldName).onChange(e)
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
