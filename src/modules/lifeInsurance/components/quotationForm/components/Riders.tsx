import { Stack, Typography } from '@mui/material'
import { useLifeInsuranceQuotationContext } from 'src/providers/lifeInsuranceQuotation'

export const Riders = () => {
    const { riders } = useLifeInsuranceQuotationContext()
    if (!riders.length) return null
    return (
        <Stack my={2} bgcolor="background.paper" p={2} borderRadius={4}>
            <Typography mb={1.5} variant="h5">
                Add ons
            </Typography>
            {riders.map(({ label, value }) => (
                <Typography my={1} variant="h6" key={value}>
                    {label}
                </Typography>
            ))}
        </Stack>
    )
}
