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
    IKeyValue,
    IProductRiderMap,
    IRiderInputs,
    IRiderInputsValue,
    Nullable,
} from 'src/utilities'
import { DrawInput } from './DrawInput'

const getControlType = (field: IRiderInputs) => {
    const controlType = field.KeywordValues.every(
        (option: { ValueField: string }) =>
            option.ValueField === 'Y' || option.ValueField === 'N'
    )
        ? 'YesNo'
        : (field.ControlType as 'Dropdown' | 'Number' | 'DOB' | 'Text')

    return controlType
}

const RenderInputs = ({
    fields,
    riderFieldName,
    currentSelectedOptionsKeywordId,
    handleUpdateCurrentSelectedOptionsKeywordId,
}: {
    fields: IRiderInputs[]
    riderFieldName: string
    currentSelectedOptionsKeywordId: {
        field: string
        id: number
    }[]
    handleUpdateCurrentSelectedOptionsKeywordId: (
        arr: { field: string; id: number }[]
    ) => void
}) => {
    const form = useFormContext()
    const { watch } = useFormContext()
    const sortedField = fields?.sort((a, b) => a.Sequence - b.Sequence)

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
        <Stack gap={1}>
            {sortedField?.map((field) => {
                // get the unique data of ValueField
                const options = field.KeywordValues?.reduce(
                    (uniqueObjects, currentObject) => {
                        const isDuplicate = uniqueObjects.some(
                            (obj) => obj.ValueField === currentObject.ValueField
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

                                return hasMatchingDependency(dependenciesArr)
                            })
                            .map((option) => ({
                                label: option.TextField,
                                value: option.ValueField,
                            }))}
                        required={form.watch(riderFieldName) === 'Y'}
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
    handleUpdateCurrentSelectedOptionsKeywordId,
    defaultValues,
}: {
    riderData: IProductRiderMap
    fields: IRiderInputs[]
    riderDescription: string
    currentSelectedOptionsKeywordId: {
        field: string
        id: number
    }[]
    handleUpdateCurrentSelectedOptionsKeywordId: (
        arr: { field: string; id: number }[]
    ) => void
    defaultValues: Nullable<IKeyValue[]>
}) => {
    const form = useFormContext()
    // console.log(fields)
    // const formData = form.watch()
    // console.log(formData)

    const riderFieldName = `@RD_${riderData.ShortForm}_FLAG`
    // const defaultValue = defaultValues?.find(
    //     (field) => field.key === riderFieldName
    // )?.value
    // form.setValue(riderFieldName, defaultValue)

    const handleCheckboxChange = (val: boolean) => {
        if (val) {
            form.setValue(riderFieldName, 'Y')

            // set the radiobuttons as false on inital rider select
            // fields.forEach((item) => {
            //     const defaultValue = defaultValues?.find(
            //         (field) => field.key === riderFieldName
            //     )?.value
            //     form.setValue(item.Keyword, defaultValue)
            // })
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
                    {riderData.ProductName}
                </Typography>
                {riderDescription.length > 0 && (
                    <Typography variant="body2" fontWeight={400} mt={0.5}>
                        {riderDescription}
                    </Typography>
                )}
            </label>
            {form.watch(riderFieldName) === 'Y' &&
                RenderInputs({
                    fields,
                    riderFieldName,
                    currentSelectedOptionsKeywordId,
                    handleUpdateCurrentSelectedOptionsKeywordId,
                })}
        </>
    )
}

export const Riders = ({
    uniqueRiderCover,
    ridersInputs,
    ridersData,
    currentSelectedOptionsKeywordId,
    handleUpdateCurrentSelectedOptionsKeywordId,
    defaultValues,
}: {
    uniqueRiderCover: Nullable<IProductRiderMap[]>
    ridersInputs: Nullable<IRiderInputs[]>
    ridersData: Nullable<IKeyValue[]>
    currentSelectedOptionsKeywordId: {
        field: string
        id: number
    }[]
    handleUpdateCurrentSelectedOptionsKeywordId: (
        arr: { field: string; id: number }[]
    ) => void
    defaultValues: Nullable<IKeyValue[]>
}) => {
    const form = useFormContext()

    return (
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

                    if (
                        !ridersData?.some(
                            (item) => item.key === rider.ProductName
                        )
                    )
                        return null

                    const currentRider =
                        ridersData?.find(
                            (item) => item.key === rider.ProductName
                        )?.value ?? ''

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
                                handleUpdateCurrentSelectedOptionsKeywordId={
                                    handleUpdateCurrentSelectedOptionsKeywordId
                                }
                                defaultValues={defaultValues}
                            />
                        </Box>
                    )
                })}
            </Stack>
        </Card>
    )
}
