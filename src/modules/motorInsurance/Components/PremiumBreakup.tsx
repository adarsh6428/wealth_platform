import { Box, Card, Divider, Stack, Typography } from '@mui/material'
import { useLocation, useSearchParams } from 'react-router-dom'
import { useMotorQuotationData } from '../hooks'

interface AddonField {
    key: string
    keyInput: null
    value: string
    keyCaption: string
    keyTooltip: string
    keyCategory: string
    isApplicable: string
    isMandatory: string
    isSelected: string
}
export const PremiumBreakup = () => {
    const location = useLocation()
    const [searchParams, setSearchParams] = useSearchParams()
    const quotationId = searchParams.get('quotationId')
    const { quotationPremiumData } = useMotorQuotationData(quotationId ?? '')
    const { offer } = location.state || {}
    const locationData = quotationPremiumData || offer
    const addonFields = locationData?.additionalField?.filter(
        (field: { keyCategory: string }) => field.keyCategory === 'ADDON'
    )

    const premiumCover = locationData?.additionalField?.filter(
        (field: { keyCategory: string }) => field.keyCategory === 'PREMIUM'
    )

    return (
        <>
            <Card sx={{ p: 2.5 }}>
                <Stack gap={1.5}>
                    <Stack flexDirection="row" gap={2}>
                        <Box
                            component="img"
                            src={`/assets/images/MotorInsurance/${locationData?.productID}.jpg`}
                            sx={{
                                width: '100px',
                                height: '60px',
                                borderRadius: 3,
                            }}
                            alt="motorInsImg"
                        />
                        <Typography variant="h6" sx={{ pt: 2.3 }}>
                            {locationData?.productName}
                        </Typography>
                    </Stack>

                    <Stack gap={2} flexDirection="row">
                        <Stack gap={0.5} flex={1}>
                            <Typography
                                variant="body2"
                                color="common.lightgrey"
                            >
                                Cover Value (IDV)
                            </Typography>
                            <Typography variant="body2" fontWeight={700}>
                                ₹
                                {locationData?.additionalField?.find(
                                    (field: { key: string }) =>
                                        field.key === 'IDV'
                                )?.value ?? 0}
                            </Typography>
                        </Stack>
                        <Stack gap={0.5} flex={1}>
                            <Typography
                                variant="body2"
                                color="common.lightgrey"
                            >
                                No Claim Bonus
                            </Typography>
                            <Typography variant="body2" fontWeight={700}>
                                0%
                            </Typography>
                        </Stack>
                    </Stack>
                </Stack>
            </Card>

            <Stack gap={2.5} sx={{ mb: 12 }} px={2.5}>
                <Typography variant="h5" mt={2}>
                    Basic Covers
                </Typography>
                {premiumCover?.map((ele: AddonField) => (
                    <Stack
                        key={ele.key}
                        gap={2}
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                    >
                        <Typography variant="body1">
                            {ele.keyCaption}
                        </Typography>
                        <Typography variant="h6">₹{ele.value}</Typography>
                    </Stack>
                ))}

                <Typography variant="h5">Addons</Typography>

                <Stack gap={1}>
                    {addonFields?.map((ele: AddonField, index: number) => (
                        <>
                            <Stack
                                gap={2}
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <Typography variant="body1">
                                    {ele.keyCaption}
                                </Typography>
                                <Typography variant="h6">
                                    {ele.isApplicable === '0'
                                        ? '-'
                                        : `₹${parseInt(ele.value, 10).toLocaleString('en-IN')}`}
                                </Typography>
                            </Stack>
                            {index !== addonFields.length - 1 && <Divider />}
                        </>
                    ))}
                </Stack>
                <Typography variant="h5">Discounts</Typography>
                <Stack
                    gap={2}
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Typography variant="body1">No Discounts</Typography>
                    {/* <Typography variant="h6">₹0</Typography> */}
                </Stack>

                <Typography variant="h5">Taxes</Typography>
                <Stack
                    gap={2}
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Typography variant="body1">GST (18%)</Typography>
                    <Typography variant="h6">₹{locationData?.gst}</Typography>
                </Stack>
                <Divider />
                <Stack
                    gap={2}
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Typography variant="h5">Total Payable</Typography>
                    <Typography variant="h5">
                        ₹{locationData?.finalPremium}
                    </Typography>
                </Stack>
            </Stack>
        </>
    )
}
