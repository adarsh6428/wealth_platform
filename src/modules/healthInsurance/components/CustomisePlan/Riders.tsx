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
import { IProductRiderMap, IRiderInputs, Nullable } from 'src/utilities'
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

    return (
        <Stack gap={1}>
            {fields.map((field) => (
                <DrawInput
                    key={field.Keyword}
                    type={getControlType(field)}
                    label={field.FieldCaption}
                    options={field.KeywordValues?.map(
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
            ))}
        </Stack>
    )
}

const InputFieldsSection = ({
    riderData,
    fields,
}: {
    riderData: IProductRiderMap
    fields: IRiderInputs[]
}) => {
    const [checked, setChecked] = useState<boolean>(false)
    const form = useFormContext()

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
                            onChange={() => {
                                handleCheckboxChange()
                            }}
                        />
                    }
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
                {/* <Typography variant="body2" fontWeight={400} mt={0.5}>
                     {riderData.ProductName}
                </Typography> */}
            </label>
            {checked && RenderInputs({ fields })}
        </>
    )
}

export const Riders = ({
    uniqueRiderCover,
    ridersInputs,
}: {
    uniqueRiderCover: Nullable<IProductRiderMap[]>
    ridersInputs: Nullable<IRiderInputs[]>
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
                return (
                    <Box key={rider.RiderId}>
                        <InputFieldsSection riderData={rider} fields={inputs} />

                        {index !== (uniqueRiderCover?.length ?? 0) - 1 ? (
                            <Divider sx={{ mt: 2 }} />
                        ) : null}
                    </Box>
                )
            })}
        </Stack>
    </Card>
)
