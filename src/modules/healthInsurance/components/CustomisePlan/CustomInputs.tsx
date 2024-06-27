import { Card, Stack, Typography } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { Fragment } from 'react/jsx-runtime'
import { IPolicyKeyword, IRiderInputsValue } from 'src/utilities'
import { DrawInput } from './DrawInput'

export const CustomInputs = ({
    filteredInputFields,
    currentSelectedOptionsKeywordId,
    handleUpdateCurrentSelectedOptionsKeywordId,
}: {
    filteredInputFields: IPolicyKeyword[] | undefined
    currentSelectedOptionsKeywordId: {
        field: string
        id: number
    }[]
    handleUpdateCurrentSelectedOptionsKeywordId: (
        arr: { field: string; id: number }[]
    ) => void
}) => {
    const { watch } = useFormContext()
    const fields = filteredInputFields

    const handleFieldOnChange = (fieldName: string) => {
        const field = fields?.find((item) => item.Keyword === fieldName)
        const OptionValue = watch(fieldName)
        const OptionId = field?.KeywordValues.find(
            (item) => item.ValueField === OptionValue
        )?.Id

        const updatedArr = currentSelectedOptionsKeywordId.flatMap((option) => {
            if (option.field === fieldName) {
                let filteredArr = currentSelectedOptionsKeywordId.filter(
                    (item) => item.field !== fieldName
                )
                filteredArr = [
                    ...currentSelectedOptionsKeywordId,
                    { field: fieldName, id: OptionId ?? 0 },
                ]
                return filteredArr
            }
            const updatedArr = [
                ...currentSelectedOptionsKeywordId,
                { field: fieldName, id: OptionId ?? 0 },
            ]
            return updatedArr
        })

        handleUpdateCurrentSelectedOptionsKeywordId(updatedArr)
    }

    const hasMatchingDependency = (dependenciesArr: string[]) =>
        dependenciesArr?.some((item) =>
            currentSelectedOptionsKeywordId
                .map((item) => item.id)
                ?.includes(parseInt(item, 10))
        )

    return (
        <Card className="customise-plan-card">
            <Typography variant="h4" className="customise-plan-card-title">
                Custom Inputs
            </Typography>

            <Stack gap={2}>
                {fields?.map((field) => {
                    const options = field.KeywordValues?.reduce(
                        (uniqueObjects, currentObject) => {
                            const isDuplicate = uniqueObjects.some(
                                (obj) =>
                                    obj.ValueField === currentObject.ValueField
                            )
                            if (!isDuplicate) {
                                uniqueObjects.push(currentObject)
                            }
                            return uniqueObjects
                        },
                        [] as IRiderInputsValue[]
                    )

                    return (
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
                                options={options
                                    ?.filter((option) => {
                                        if (
                                            option.Dependencies === '' ||
                                            option.Dependencies === null
                                        ) {
                                            return true // include the field if Dependencies is empty
                                        }
                                        const dependenciesArr =
                                            option.Dependencies?.split(',')

                                        return hasMatchingDependency(
                                            dependenciesArr
                                        )
                                    })
                                    .map((option) => ({
                                        label: option.TextField,
                                        value: option.ValueField,
                                    }))}
                                required
                                // disabled={}
                                fieldName={field.Keyword}
                                handleFieldOnChange={handleFieldOnChange}
                            />
                        </Fragment>
                    )
                })}
            </Stack>
        </Card>
    )
}
