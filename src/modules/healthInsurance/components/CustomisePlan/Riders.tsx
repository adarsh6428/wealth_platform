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
        // const sortedFieldsData = fields.sort((a, b) => a.Sequence - b.Sequence)

        <Stack gap={1}>
            {fields.map((field) => {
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
                console.log(form.watch(riderFieldName) === 'Y')
                // console.log(form.watch())

                return (
                    <DrawInput
                        key={field.Keyword}
                        // type="Text"
                        type={getControlType(field)}
                        label={field.FieldCaption}
                        options={options?.map(
                            (option: {
                                TextField: string
                                ValueField: string
                            }) => ({
                                label: option.TextField,
                                value: option.ValueField,
                            })
                        )}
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
}) => {
    const form = useFormContext()
    // const formData = form.watch()
    // console.log(formData)

    const riderFieldName = `@RD_${riderData.ShortForm}_FLAG`

    const handleCheckboxChange = (val: boolean) => {
        if (val) {
            form.setValue(riderFieldName, 'Y')

            // set the radiobuttons as false on inital rider select
            fields.map(
                (item) =>
                    getControlType(item) === 'YesNo' &&
                    form.setValue(item.Keyword, 'N')
                // form.setValue(item.Keyword, item.DefaultValue)
            )
        } else {
            form.setValue(riderFieldName, 'N')

            // reset the selected rider fields
            const values = form.getValues()
            fields.map((item) =>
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
}) => (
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
                        />
                    </Box>
                )
            })}
        </Stack>
    </Card>
)
