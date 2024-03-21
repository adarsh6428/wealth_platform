import { Divider, Stack, Typography } from '@mui/material'
import { Fragment } from 'react'
import { useFormContext } from 'react-hook-form'
import { CheckboxInput } from 'src/components/inputs/checkboxInput'
import { useLifeInsuranceQuotationContext } from 'src/providers/lifeInsuranceQuotation'
import { GenericPlanFields } from '.'

export const Riders = () => {
    const { riderWithFields } = useLifeInsuranceQuotationContext()
    const { watch } = useFormContext()
    if (!riderWithFields.length) return null
    return (
        <Stack my={2} bgcolor="background.paper" p={2} borderRadius={4}>
            <Typography mb={1.5} variant="h5">
                Addons
            </Typography>
            {riderWithFields.map(
                ({ label, id, fields, description }, index) => (
                    <Fragment key={id}>
                        {index !== 0 && <Divider sx={{ mt: 2, mb: 2 }} />}
                        <CheckboxInput
                            name={id.toString()}
                            label={
                                <Typography variant="h6">{label}</Typography>
                            }
                        />
                        <Typography mt={0.5} variant="body2">
                            {description}
                        </Typography>
                        <Stack
                            gap={1}
                            sx={{ opacity: watch(id.toString()) ? 1 : 0.6 }}
                        >
                            {fields.map((field) => (
                                <GenericPlanFields
                                    key={field.id}
                                    {...field}
                                    disabled={!watch(id.toString())}
                                />
                            ))}
                        </Stack>
                    </Fragment>
                )
            )}
        </Stack>
    )
}
