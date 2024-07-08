import { Box, Button, Card, Divider, Stack, Typography } from '@mui/material'
import {
    createSearchParams,
    useLocation,
    useNavigate,
    useParams,
    useSearchParams,
} from 'react-router-dom'
import { ButtonContainer } from 'src/components'
import { useGenerateProposalForm } from 'src/modules/lifeInsurance/hooks'
import { useMotorInsuranceContext } from 'src/providers'
import { ISaveApplication } from 'src/utilities'
import { useMotorQuotationData } from '../hooks'

interface AddonField {
    keyName: string
    keyInput: null
    keyOutput: string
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
    const locationData = convertKeysToLowercase(quotationPremiumData) || offer

    const addonFields = locationData?.additionalField?.filter(
        (field: { keyCategory: string }) => field.keyCategory === 'ADDON'
    )

    const premiumCover = locationData?.additionalField.filter(
        (field: { keyCategory: string }) => field.keyCategory === 'PREMIUM'
    )
    const { customerId } = useParams()
    const navigate = useNavigate()
    const { postSaveApplication } = useGenerateProposalForm()
    const { vehicleData } = useMotorInsuranceContext()

    const onProposalFill = () => {
        postSaveApplication.mutate(undefined, {
            onSuccess: (res) => {
                const response = res.data?.response as ISaveApplication[]
                const proposalId = response?.find(
                    ({ proposaluniqueid }) => !!proposaluniqueid
                )?.proposaluniqueid

                if (!proposalId) return
                navigate({
                    pathname: `/${customerId}/motor-insurance/proposal-form/${proposalId}`,
                    search: createSearchParams({
                        productId: (locationData.productID ?? '').toString(),
                        quotationId: (
                            locationData.quotationNo ?? ''
                        ).toString(),
                    })?.toString(),
                })
            },
        })
    }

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
                                    (field: { keyName: string }) =>
                                        field.keyName === 'IDV'
                                )?.keyOutput ?? 0}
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
                                ₹ 0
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
                        key={ele.keyName}
                        gap={2}
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                    >
                        <Typography variant="body1">
                            {ele.keyCaption}
                        </Typography>
                        <Typography variant="h6">₹{ele.keyOutput}</Typography>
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
                                        : `₹${parseInt(ele.keyOutput, 10).toLocaleString('en-IN')}`}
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
                    <Typography variant="body1">Discounts</Typography>
                    <Typography variant="h6">₹0</Typography>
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

            <ButtonContainer
                sx={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    // backgroundColor: 'primary.dark',
                }}
            >
                <Button
                    variant="contained"
                    fullWidth
                    sx={{
                        background: 'none',
                        border: '2px solid #0E86A6',
                        color: '#0E86A6',
                    }}
                    onClick={onProposalFill}
                >
                    PAY LATER
                </Button>
                <Button
                    variant="contained"
                    href={`/${customerId}/motor-insurance/products/${offer?.productID}/pay-premium/${offer?.quotationNo}?make=${vehicleData.make}&model=${vehicleData?.model}&fuelType=${vehicleData?.fueltype}&vehicleid=${vehicleData?.vehicleid}&rtoCode=${vehicleData?.rtocode}&rtoName=${vehicleData?.rtoname}&policyStatus=${vehicleData?.previousPolicyStatus}&policyClaim=${vehicleData?.claimsInPreviousPolicy}`}
                    fullWidth
                >
                    PAY NOW
                </Button>
            </ButtonContainer>
        </>
    )
}

function toLowerFirstLetter(str: string): string {
    return str.charAt(0).toLowerCase() + str.slice(1)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type JsonObject = { [key: string]: any }
type JsonArray = []
type JsonValue = JsonObject | JsonArray | string | number | boolean | null

function convertKeysToLowercase(obj: JsonValue): JsonValue {
    if (Array.isArray(obj)) {
        return obj.map((item) => convertKeysToLowercase(item))
    }
    if (obj !== null && typeof obj === 'object') {
        return Object.keys(obj).reduce((acc: JsonObject, key: string) => {
            acc[toLowerFirstLetter(key)] = convertKeysToLowercase(obj[key])
            return acc
        }, {})
    }
    return obj
}
