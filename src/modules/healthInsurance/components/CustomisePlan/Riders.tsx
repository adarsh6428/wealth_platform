import {
    Box,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    Stack,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import {
    IKeyValue,
    IProductRiderMap,
    IRiderInputs,
    IRiderInputsValue,
    Nullable,
} from 'src/utilities'
import { DrawInput } from './DrawInput'

const RenderInputs = ({ fields }: { fields: IRiderInputs[] }) => {
    const getControlType = (field: IRiderInputs) => {
        const controlType = field.KeywordValues.every(
            (option: { ValueField: string }) =>
                option.ValueField === 'Y' || option.ValueField === 'N'
        )
            ? 'YesNo'
            : (field.ControlType as 'Dropdown' | 'Number' | 'DOB' | 'Text')

        return controlType
    }

    // const sortedFieldsData = fields.sort((a, b) => a.Sequence - b.Sequence)

    return (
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

                return (
                    <DrawInput
                        key={field.Keyword}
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
                        fieldName={field.Keyword}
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
}: {
    riderData: IProductRiderMap
    fields: IRiderInputs[]
    riderDescription: string
}) => {
    const form = useFormContext()
    const formData = form.watch()

    // We have data in quotation fetch
    const isCheckInitialEnabled = fields.some((field) => {
        if (field.Keyword in formData) {
            const fieldValue = formData[field.Keyword]
            return field.KeywordValues.some(
                (kv) => kv.ValueField === fieldValue
            )
        }
        return false
    })

    const [checked, setChecked] = useState<boolean>(isCheckInitialEnabled)

    const handleCheckboxChange = () => {
        if (checked) {
            const values = form.getValues()
            fields.map((item) =>
                form.resetField(item.Keyword as keyof typeof values)
            )
        }
        setChecked(!checked)
    }

    return (
        <>
            <Stack className="card-checkbox-grid" alignItems="flex-start">
                <FormControlLabel
                    control={
                        <Checkbox
                            color="secondary"
                            id={`riders-${riderData.ProductName.replace(/\s+/g, '')}`}
                            checked={checked}
                            onChange={() => {
                                handleCheckboxChange()
                            }}
                        />
                    }
                    checked={checked}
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
                <Typography variant="body2" fontWeight={700}>
                    {riderData.ProductName}
                </Typography>
                {riderDescription.length > 0 && (
                    <Typography variant="body2" fontWeight={400} mt={0.5}>
                        {riderDescription}
                    </Typography>
                )}
            </label>
            {checked && RenderInputs({ fields })}
        </>
    )
}

export const Riders = ({
    uniqueRiderCover,
    ridersInputs,
    ridersData,
}: {
    uniqueRiderCover: Nullable<IProductRiderMap[]>
    ridersInputs: Nullable<IRiderInputs[]>
    ridersData: Nullable<IKeyValue[]>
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
                        />
                    </Box>
                )
            })}
        </Stack>
    </Card>
)
