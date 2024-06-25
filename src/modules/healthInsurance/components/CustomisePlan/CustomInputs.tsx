import { Card, Stack, Typography } from '@mui/material'
import { Fragment } from 'react/jsx-runtime'
import { IPolicyKeyword } from 'src/utilities'
import { DrawInput } from './DrawInput'

export const CustomInputs = ({
    filteredInputFields,
    FillKeywordAndParentKeywords,
    FillDependentKeywordValuesAndParentKeywordValues,
}: {
    filteredInputFields: IPolicyKeyword[] | undefined
    FillKeywordAndParentKeywords: (field: IPolicyKeyword) => void
    FillDependentKeywordValuesAndParentKeywordValues: (
        field: IPolicyKeyword
    ) => void
}) => {
    const fields = filteredInputFields
    // console.log(fields)

    return (
        <Card className="customise-plan-card">
            <Typography variant="h4" className="customise-plan-card-title">
                Custom Inputs
            </Typography>

            <Stack gap={2}>
                {fields?.map((field, index) => (
                    // console.log(field)
                    // console.log(FillKeywordAndParentKeywords(field))
                    // console.log(
                    //     FillDependentKeywordValuesAndParentKeywordValues(field)
                    // )

                    <Fragment key={field.Keyword}>
                        <DrawInput
                            type={
                                field.ControlType as
                                    | 'Dropdown'
                                    | 'Number'
                                    | 'DOB'
                                    | 'Text'
                            }
                            label={field.FieldCaption}
                            options={field.KeywordValues?.map((option) => ({
                                label: option.TextField,
                                value: option.ValueField,
                            }))}
                            required
                            // disabled={}
                            fieldName={field.Keyword}
                        />
                    </Fragment>
                ))}
            </Stack>
        </Card>
    )
}
