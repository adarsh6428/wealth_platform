import { DateInput, DropDown, RadioButtons, TextInput } from 'src/components'
import { LabelWithValue } from 'src/utilities'

export const DrawInput = ({
    type,
    label,
    options,
    fieldName,
    required,
}: {
    type: 'Dropdown' | 'Number' | 'DOB' | 'Text' | 'YesNo'
    label: string
    options?: LabelWithValue<string>[]
    fieldName: string
    required?: boolean
}) => (
    <>
        {type === 'Dropdown' && (
            <DropDown
                variant="dark"
                options={options}
                placeholder={label}
                // IsMandatory is not used
                //   {...register(Keyword, {
                //       required: {
                //           value: IsMandatory,
                //           message: `${FieldCaption} is required`,
                //       },
                //   })}
                name={fieldName}
                label={label}
            />
        )}

        {type === 'Number' && (
            <TextInput
                name={fieldName}
                type="number"
                variant="dark"
                label={label}
                placeholder={label}
            />
        )}

        {type === 'DOB' && (
            <DateInput
                name={fieldName}
                variant="dark"
                label={label}
                placeholder={label}
            />
        )}

        {type === 'Text' && (
            <TextInput
                name={fieldName}
                variant="dark"
                label={label}
                placeholder={label}
            />
        )}

        {/* // TODO: Radio Type */}

        {type === 'YesNo' && (
            <RadioButtons
                name={fieldName}
                label={label}
                // required={required}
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
