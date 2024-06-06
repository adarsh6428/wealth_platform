import { Card, Stack, Typography } from '@mui/material'
import { Fragment } from 'react/jsx-runtime'
import { DateInput, DropDown, TextInput } from 'src/components'
import { IPolicyKeyword } from 'src/utilities'

export const CustomInputs = ({
    filteredInputFields,
}: {
    filteredInputFields: IPolicyKeyword[] | undefined
}) => {
    const fields = filteredInputFields
    // const { register } = useFormContext()

    return (
        <Card className="customise-plan-card">
            <Typography variant="h4" className="customise-plan-card-title">
                Custom Inputs
            </Typography>

            <Stack gap={2}>
                {fields?.map((field) => (
                    <Fragment key={field.Keyword}>
                        {field.ControlType === 'Dropdown' && (
                            <DropDown
                                variant="dark"
                                options={field.KeywordValues.map((option) => ({
                                    label: option.TextField,
                                    value: option.ValueField,
                                }))}
                                placeholder={field.FieldCaption}
                                // field.IsMandatory is not used
                                //   {...register(field.Keyword, {
                                //       required: {
                                //           value: field.IsMandatory,
                                //           message: `${field.FieldCaption} is required`,
                                //       },
                                //   })}
                                name={field.Keyword}
                                label={field.FieldCaption}
                            />
                        )}

                        {field.ControlType === 'Number' && (
                            <TextInput
                                name={field.Keyword}
                                type="number"
                                variant="dark"
                                label={field.FieldCaption}
                                placeholder={field.FieldCaption}
                            />
                        )}

                        {field.ControlType === 'DOB' && (
                            <DateInput
                                name={field.Keyword}
                                variant="dark"
                                label={field.FieldCaption}
                                placeholder={field.FieldCaption}
                            />
                        )}

                        {field.ControlType === 'Text' && (
                            <TextInput
                                name={field.Keyword}
                                variant="dark"
                                label={field.FieldCaption}
                                placeholder={field.FieldCaption}
                            />
                        )}
                    </Fragment>
                ))}
            </Stack>
        </Card>
    )
}
