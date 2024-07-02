import {
    Box,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    Stack,
    Typography,
} from '@mui/material'
import { useFormContext } from 'react-hook-form'
import {
    ICurrentSelectedOptionsWithId,
    IInputKeywordDefaultValues,
    IKeyValue,
    IProductRiderMap,
    IRiderInputs,
    IRiderInputsValue,
    Nullable,
    decodeUnicode,
    updateDependencyArr,
} from 'src/utilities'
import { DrawInput } from './DrawInput'

const getControlType = (field: IRiderInputs) => {
    const controlType = field.KeywordValues.every(
        (option: { ValueField: string }) =>
            option.ValueField === 'Y' || option.ValueField === 'N'
    )
        ? 'YesNo'
        : (field.ControlType as
              | 'Dropdown'
              | 'Number'
              | 'DOB'
              | 'Text'
              | 'Radio')

    return controlType
}

const RenderInputs = ({
    fields,
    riderFieldName,
    currentSelectedOptionsKeywordId,
    setCurrentSelectedOptionsKeywordId,
    InputKeywordDefaultValues,
}: {
    fields: IRiderInputs[]
    riderFieldName: string
    currentSelectedOptionsKeywordId: Nullable<ICurrentSelectedOptionsWithId[]>
    setCurrentSelectedOptionsKeywordId: React.Dispatch<
        React.SetStateAction<Nullable<ICurrentSelectedOptionsWithId[]>>
    >
    InputKeywordDefaultValues: Nullable<IInputKeywordDefaultValues[]>
}) => {
    const form = useFormContext()
    const { watch, resetField } = useFormContext()

    const handleFieldOnChange = (fieldName: string) => {
        const OptionValue = watch(fieldName)
        const OptionId =
            InputKeywordDefaultValues?.find(
                (item) =>
                    item.Keyword === fieldName &&
                    item.ValueField === OptionValue
            )?.Id ?? -1

        const updatedArr =
            updateDependencyArr(
                fieldName,
                currentSelectedOptionsKeywordId,
                OptionId
            ) ?? []

        // Reset the sub dependent fields
        const currentSelectedObj = updatedArr.find(
            (item) => item.field === fieldName
        )
        const childDependentFields = fields?.filter((field) =>
            field.KeywordValues?.some((option) =>
                option.Dependencies?.split(',').includes(
                    currentSelectedObj?.id.toString() ?? 'fallback'
                )
            )
        )
        childDependentFields?.forEach((field) => resetField(field.Keyword))

        // Update the arr with InputKeywordDefaultValues
        setCurrentSelectedOptionsKeywordId(updatedArr)
    }

    const hasMatchingDependency = (dependenciesArr: string[]) =>
        dependenciesArr?.some((item) =>
            currentSelectedOptionsKeywordId
                ?.map((item) => item.id)
                ?.includes(parseInt(item, 10))
        )

    const sortedField = fields?.sort((a, b) => a.Sequence - b.Sequence)

    // console.log(sortedField)

    return (
        <Stack gap={1}>
            {sortedField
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

                ?.map((field) => {
                    // get the unique data of ValueField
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
                        <DrawInput
                            key={field.Keyword}
                            // type="Text"
                            type={getControlType(field)}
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
                            required={form.watch(riderFieldName) === 'Y'} // TODO: test required condition
                            fieldName={field.Keyword}
                            handleFieldOnChange={handleFieldOnChange}
                        />
                    )
                })}
        </Stack>
    )
}

const InputFieldsSection = ({
    riderData,
    fields,
    riderDescription,
    currentSelectedOptionsKeywordId,
    setCurrentSelectedOptionsKeywordId,
    InputKeywordDefaultValues,
    defaultValues,
}: {
    riderData: IProductRiderMap
    fields: IRiderInputs[]
    riderDescription: string
    currentSelectedOptionsKeywordId: Nullable<ICurrentSelectedOptionsWithId[]>
    setCurrentSelectedOptionsKeywordId: React.Dispatch<
        React.SetStateAction<Nullable<ICurrentSelectedOptionsWithId[]>>
    >
    InputKeywordDefaultValues: Nullable<IInputKeywordDefaultValues[]>
    defaultValues: Nullable<IKeyValue[]>
}) => {
    const form = useFormContext()
    const riderFieldName = `@RD_${riderData.ShortForm}_FLAG`

    const handleCheckboxChange = (val: boolean) => {
        if (val) {
            form.setValue(riderFieldName, 'Y')
            // console.log(defaultValues)

            // set the radiobuttons as default values from param
            fields.forEach((item) => {
                const options = item.KeywordValues?.map(
                    (options) => options.ValueField
                )
                const defaultValue =
                    defaultValues?.find((field) => field.key === riderFieldName)
                        ?.value ?? ''

                const isIncluded = options?.includes(defaultValue)

                if (isIncluded) {
                    form.setValue(item.Keyword, defaultValue)
                } else {
                    const values = form.getValues()
                    form.resetField(item.Keyword as keyof typeof values)
                }
            })
        } else {
            form.setValue(riderFieldName, 'N')

            // reset the selected rider fields
            const values = form.getValues()
            fields.forEach((item) =>
                form.resetField(item.Keyword as keyof typeof values)
            )
        }
    }

    return (
        <>
            <Stack className="card-checkbox-grid" alignItems="flex-start">
                <FormControlLabel
                    control={
                        <Checkbox
                            color="secondary"
                            id={`riders-${riderData.ProductName.replace(/\s+/g, '')}`}
                            checked={form.watch(riderFieldName) === 'Y'}
                            onChange={(e, val) => {
                                handleCheckboxChange(val)
                            }}
                        />
                    }
                    checked={form.watch(riderFieldName) === 'Y'}
                    sx={{
                        '& .MuiButtonBase-root': {
                            color: 'common.white',
                        },
                    }}
                    label={undefined}
                />
                <Typography variant="body2" className="price-text">
                    TO BE CALCULATED
                </Typography>
            </Stack>
            <label
                htmlFor={`riders-${riderData.ProductName.replace(/\s+/g, '')}`}
            >
                <Typography variant="body1" fontWeight={700}>
                    {decodeUnicode(riderData.ProductName)}
                </Typography>
                {riderDescription.length > 0 && (
                    <Typography variant="body2" fontWeight={400} mt={0.5}>
                        {decodeUnicode(riderDescription)}
                    </Typography>
                )}
            </label>
            {form.watch(riderFieldName) === 'Y' &&
                fields.length > 0 &&
                RenderInputs({
                    fields,
                    riderFieldName,
                    currentSelectedOptionsKeywordId,
                    setCurrentSelectedOptionsKeywordId,
                    InputKeywordDefaultValues,
                })}
        </>
    )
}

export const Riders = ({
    uniqueRiderCover,
    ridersInputs,
    ridersData,
    currentSelectedOptionsKeywordId,
    setCurrentSelectedOptionsKeywordId,
    InputKeywordDefaultValues,
    defaultValues,
}: {
    uniqueRiderCover: Nullable<IProductRiderMap[]>
    ridersInputs: Nullable<IRiderInputs[]>
    ridersData: Nullable<IKeyValue[]>
    currentSelectedOptionsKeywordId: Nullable<ICurrentSelectedOptionsWithId[]>
    setCurrentSelectedOptionsKeywordId: React.Dispatch<
        React.SetStateAction<Nullable<ICurrentSelectedOptionsWithId[]>>
    >
    InputKeywordDefaultValues: Nullable<IInputKeywordDefaultValues[]>
    defaultValues: Nullable<IKeyValue[]>
}) => (
    // const form = useFormContext()
    <Card className="customise-plan-card">
        <Typography variant="h4" className="customise-plan-card-title">
            Riders
        </Typography>

        <Stack gap={2}>
            {uniqueRiderCover?.map((rider, index) => {
                const inputs =
                    ridersInputs?.filter(
                        (input) => input.ProductId === rider.RiderId
                    ) ?? []

                if (!ridersData?.some((item) => item.key === rider.ProductName))
                    return null

                const currentRider =
                    ridersData?.find((item) => item.key === rider.ProductName)
                        ?.value ?? ''

                // const riderFieldName = `@RD_${rider.ShortForm}_FLAG`
                // const defaultValue = defaultValues?.find(
                //     (field) => field.key === riderFieldName
                // )?.value
                // form.setValue(riderFieldName, defaultValue)

                return (
                    <Box key={rider.RiderId}>
                        {index !== 0 ? <Divider sx={{ mt: 2 }} /> : null}

                        <InputFieldsSection
                            riderData={rider}
                            riderDescription={currentRider}
                            fields={inputs}
                            currentSelectedOptionsKeywordId={
                                currentSelectedOptionsKeywordId
                            }
                            setCurrentSelectedOptionsKeywordId={
                                setCurrentSelectedOptionsKeywordId
                            }
                            InputKeywordDefaultValues={
                                InputKeywordDefaultValues
                            }
                            defaultValues={defaultValues}
                            // handleUpdateCurrentSelectedOptionsKeywordId={
                            //     handleUpdateCurrentSelectedOptionsKeywordId
                            // }
                        />
                    </Box>
                )
            })}
        </Stack>
    </Card>
)
