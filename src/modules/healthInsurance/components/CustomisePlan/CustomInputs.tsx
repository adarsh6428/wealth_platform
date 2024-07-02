import { Card, Stack, Typography } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { Fragment } from 'react/jsx-runtime'
import {
    ICurrentSelectedOptionsWithId,
    IInputKeywordDefaultValues,
    IPolicyKeyword,
    IRiderInputsValue,
    Nullable,
} from 'src/utilities'
import { DrawInput } from './DrawInput'

export const CustomInputs = ({
    filteredInputFields,
    currentSelectedOptionsKeywordId,
    setCurrentSelectedOptionsKeywordId,
    InputKeywordDefaultValues,
}: {
    filteredInputFields: IPolicyKeyword[] | undefined
    currentSelectedOptionsKeywordId: Nullable<ICurrentSelectedOptionsWithId[]>
    setCurrentSelectedOptionsKeywordId: React.Dispatch<
        React.SetStateAction<Nullable<ICurrentSelectedOptionsWithId[]>>
    >
    InputKeywordDefaultValues: Nullable<IInputKeywordDefaultValues[]>
}) => {
    const { watch, resetField } = useFormContext()
    const fields = filteredInputFields

    const handleFieldOnChange = (fieldName: string) => {
        const OptionValue = watch(fieldName)
        const OptionId =
            InputKeywordDefaultValues?.find(
                (item) =>
                    item.Keyword === fieldName &&
                    item.ValueField === OptionValue
            )?.Id ?? -1

        const updateDependencyArr = (fieldName: string) => {
            const currentFieldsArr = currentSelectedOptionsKeywordId?.map(
                (item) => item.field
            )
            if (currentFieldsArr?.includes(fieldName)) {
                const filteredArr = currentSelectedOptionsKeywordId?.filter(
                    (item) => item.field !== fieldName
                )
                const updatedArr = [
                    ...(filteredArr ?? []),
                    { field: fieldName, id: OptionId },
                ]
                return updatedArr
            }
            const filteredArr = currentSelectedOptionsKeywordId?.filter(
                (item) => item.field !== fieldName
            )
            const updatedArr = [
                ...(filteredArr ?? []),
                { field: fieldName, id: OptionId },
            ]
            return updatedArr
        }
        const arr = updateDependencyArr(fieldName) ?? []

        // Reset the sub dependent fields
        const currentSelectedObj = arr.find((item) => item.field === fieldName)
        const childDependentFields = fields?.filter((field) =>
            field.KeywordValues?.some((option) =>
                option.Dependencies?.split(',').includes(
                    currentSelectedObj?.id.toString() ?? 'fallback'
                )
            )
        )
        childDependentFields?.forEach((field) => resetField(field.Keyword))

        // Update the arr with InputKeywordDefaultValues
        setCurrentSelectedOptionsKeywordId(arr)
    }

    const hasMatchingDependency = (dependenciesArr: string[]) =>
        dependenciesArr?.some((item) =>
            currentSelectedOptionsKeywordId
                ?.map((item) => item.id)
                ?.includes(parseInt(item, 10))
        )

    // console.log(currentSelectedOptionsKeywordId)

    return (
        <Card className="customise-plan-card">
            <Typography variant="h4" className="customise-plan-card-title">
                Custom Inputs
            </Typography>

            <Stack gap={2}>
                {fields
                    ?.filter((field) => {
                        if (
                            field.Dependencies === '' ||
                            field.Dependencies === null
                        ) {
                            return true // include the field if Dependencies is empty
                        }
                        const dependenciesArr = field.Dependencies?.split(',')

                        return hasMatchingDependency(dependenciesArr)
                    })
                    .map((field) => {
                        const options = field.KeywordValues?.reduce(
                            (uniqueObjects, currentObject) => {
                                const isDuplicate = uniqueObjects.some(
                                    (obj) =>
                                        obj.ValueField ===
                                        currentObject.ValueField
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
                                            | 'Radio'
                                    }
                                    // label={field.Keyword}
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
                                        ?.map((option) => ({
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
