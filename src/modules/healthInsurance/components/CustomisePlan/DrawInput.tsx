import { DateInput, DropDown, TextInput } from 'src/components'
import { LabelWithValue } from 'src/utilities'

export const DrawInput = ({
    type,
    label,
    options,
    fieldName,
}: {
    type: 'Dropdown' | 'Number' | 'DOB' | 'Text'
    label: string
    options?: LabelWithValue<string>[]
    fieldName: string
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
    </>
)
