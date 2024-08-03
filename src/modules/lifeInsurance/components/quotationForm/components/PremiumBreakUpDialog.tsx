import { Dialog, Divider, Stack, Typography } from '@mui/material'
import { Fragment } from 'react'
import { ButtonContainer } from 'src/components'
import {
    useCountryContext,
    useLifeInsuranceQuotationContext,
} from 'src/providers'
import { DialogHeader } from './DialogHeader'

export const PremiumBreakUpDialog = () => {
    const { symbol } = useCountryContext()
    const { openPremiumBreakDialog, setOpenPremiumBreakDialog } =
        useLifeInsuranceQuotationContext()
    return (
        <Dialog
            fullScreen
            open={openPremiumBreakDialog}
            onClose={() => setOpenPremiumBreakDialog(false)}
            PaperProps={{
                'aria-label': 'Premium Breakup',
            }}
        >
            <DialogHeader
                title="Premium Break-Up"
                subtitle="Protect Super Life"
                onClose={() => setOpenPremiumBreakDialog(false)}
            />
            <Stack p={2} gap={3.5}>
                <Stack gap={2}>
                    <Typography variant="h6">Product</Typography>
                    <Stack gap={1}>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            gap={1}
                        >
                            <Typography variant="body1">
                                {mockData.product.productName}
                            </Typography>
                            <Typography variant="h6">
                                {symbol}
                                {mockData.product.sumAssured.toLocaleString()}
                            </Typography>
                        </Stack>
                        <Divider />
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            gap={1}
                        >
                            <Typography variant="body1">
                                {mockData.product.feature}
                            </Typography>
                            <Typography variant="h6">
                                {symbol}
                                {mockData.product.featureAmount.toLocaleString()}
                            </Typography>
                        </Stack>
                    </Stack>
                </Stack>
                <Stack gap={2}>
                    <Typography variant="h6">Addons</Typography>
                    <Stack gap={1}>
                        {mockData.addOns.map((addOn, index) => (
                            <Fragment key={addOn.label}>
                                {index !== 0 && <Divider />}
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    gap={1}
                                >
                                    <Typography variant="body1">
                                        {addOn.label}
                                    </Typography>
                                    <Typography variant="h6">
                                        {symbol}
                                        {addOn.value.toLocaleString()}
                                    </Typography>
                                </Stack>
                            </Fragment>
                        ))}
                    </Stack>
                </Stack>
                <Stack gap={2}>
                    <Typography variant="h6">Taxes</Typography>
                    <Stack gap={1}>
                        {mockData.taxes.map((tax) => (
                            <Stack
                                key={tax.label}
                                direction="row"
                                justifyContent="space-between"
                                gap={1}
                            >
                                <Typography variant="body1">
                                    {tax.label}
                                </Typography>
                                <Typography variant="h6">
                                    {symbol}
                                    {tax.value.toLocaleString()}
                                </Typography>
                            </Stack>
                        ))}
                    </Stack>
                </Stack>
            </Stack>
            <ButtonContainer sx={{ paddingY: 1.5, height: 64 }}>
                <Typography variant="h6">Total</Typography>
                <Stack alignItems="flex-end">
                    <Typography variant="h6">
                        {symbol}
                        {mockData.product.sumAssured.toLocaleString()}
                    </Typography>
                    <Typography variant="caption" fontSize={11}>
                        Monthly
                    </Typography>
                </Stack>
            </ButtonContainer>
        </Dialog>
    )
}

const mockData = {
    product: {
        productName: 'HDFC Protect Super Life',
        sumAssured: 1250,
        feature: 'Lumpsum Payment on Death',
        featureAmount: 200,
    },
    addOns: [
        { label: 'Critical Illness', value: 1250 },
        { label: 'Accidental Disability', value: 850 },
        { label: 'CritiCare Plus Benefit', value: 450 },
        {
            label: 'Accidental Total and Permanent Disability Benefit',
            value: 150,
        },
    ],
    taxes: [{ label: 'GST', value: 1250 }],
}
