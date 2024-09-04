import { ExpandMoreOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Collapse,
    Stack,
    Typography,
} from '@mui/material'
import { AxiosResponse } from 'axios'
import { useState } from 'react'
import { UseMutationResult } from 'react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { useAgentContext, useMotorInsuranceContext } from 'src/providers'
import {
    IOfferMotor,
    IProductSuggestionLog,
} from 'src/utilities/types/motorInsurance.types'
import { useVehicleAddOn } from '../hooks'

export const MotorOfferCard = ({
    offer,
    getMotorPremiumMaster,
    updateProductSuggestionsLog,
}: {
    offer: IOfferMotor
    getMotorPremiumMaster: UseMutationResult<
        AxiosResponse,
        unknown,
        {
            productid: string
            isFinalQuoteProceed: boolean
        },
        unknown
    >
    updateProductSuggestionsLog: UseMutationResult<
        AxiosResponse<unknown, unknown>,
        unknown,
        IProductSuggestionLog,
        unknown
    >
}) => {
    const [isMoreAddOnsOpen, setIsMoreAddOnsOpen] = useState<boolean>(false)
    const { motor, customerId } = useParams()
    const navigate = useNavigate()
    const addonFields = offer?.additionalField.filter(
        (field) => field.keyCategory === 'ADDON'
    )
    const { vehicleData } = useMotorInsuranceContext()
    const [isApiFetching, setIsApiFetching] = useState(false)
    const { addOnMasterList } = useVehicleAddOn()
    const { agentDetails } = useAgentContext()

    const handleButtonClick = () => {
        setIsApiFetching(true)
        getMotorPremiumMaster.mutate(
            {
                productid: offer.productID,
                isFinalQuoteProceed: true,
            },
            {
                onSuccess: (res) => {
                    setIsApiFetching(false)
                    const offer = res.data.response
                    navigate(
                        `/${customerId}/${motor}/motor-insurance/plan-details?make=${vehicleData.make}&model=${vehicleData.model}&fuelType=${vehicleData.fueltype}&vehicleid=${vehicleData.vehicleid}&rtoCode=${vehicleData.rtocode}&rtoName=${vehicleData.rtoname}&policyStatus=${vehicleData.previousPolicyStatus}&policyClaim=${vehicleData.claimsInPreviousPolicy}&quotationId=${offer.quotationNo}`,
                        {
                            state: { offer },
                        }
                    )
                },
            }
        )
    }

    return (
        <Card sx={{ p: 2, borderRadius: 2 }}>
            <Stack gap={2}>
                <Stack
                    flexDirection="row"
                    gap={2}
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Box
                        component="img"
                        src={`/assets/images/MotorInsurance/${offer?.productID}.jpg`}
                        sx={{ borderRadius: 2, width: '100px', height: '50px' }}
                    />
                    <Stack gap={0.5} alignItems="flex-end">
                        <Typography variant="body2" fontSize="11px">
                            IDV
                        </Typography>
                        <Typography variant="body1" fontWeight="700">
                            ₹
                            {offer?.additionalField?.find(
                                (field) => field.key === 'IDV'
                            )?.value ?? 0}
                        </Typography>
                    </Stack>
                </Stack>

                <Stack
                    alignItems="center"
                    justifyContent="center"
                    flexDirection="row"
                    gap={1}
                    onClick={() => setIsMoreAddOnsOpen((p) => !p)}
                >
                    <Typography variant="body2">
                        {
                            addonFields?.filter(
                                (cost) => cost.isApplicable !== '0'
                            ).length
                        }
                        {`/${addOnMasterList?.length} Add-ons Added `}
                    </Typography>
                    <ExpandMoreOutlined
                        sx={{
                            transform: isMoreAddOnsOpen
                                ? 'rotate(180deg)'
                                : 'none',
                            transition: '0.1s',
                        }}
                    />
                </Stack>
            </Stack>

            <Collapse in={isMoreAddOnsOpen}>
                <Stack gap={1}>
                    <Stack
                        gap={2}
                        alignItems="center"
                        justifyContent="space-between"
                        flexDirection="row"
                    >
                        <Typography variant="h6">Base</Typography>
                        <Typography variant="h6">
                            {' '}
                            ₹
                            {offer?.additionalField?.find(
                                (field) => field.key === 'BasePremium'
                            )?.value ?? 0}
                        </Typography>
                    </Stack>
                    {addonFields?.map((ele, index) => (
                        <Stack
                            gap={2}
                            alignItems="center"
                            justifyContent="space-between"
                            flexDirection="row"
                            // eslint-disable-next-line react/no-array-index-key
                            key={index}
                        >
                            <Typography
                                variant="body2"
                                sx={{
                                    textDecoration:
                                        ele.isApplicable === '0'
                                            ? 'line-through'
                                            : 'none',
                                }}
                            >
                                {ele.keyCaption}
                            </Typography>
                            <Typography variant="body2">
                                {ele.isApplicable === '0'
                                    ? '-'
                                    : `₹${parseInt(ele.value, 10).toLocaleString('en-IN')}`}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </Collapse>
            <Box>
                <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2, backgroundColor: 'primary.dark' }}
                    onClick={() => {
                        handleButtonClick()
                        updateProductSuggestionsLog.mutate({
                            productSuggestionLogId:
                                offer?.productSuggestionLogId,
                            selectedProductId: offer?.productID,
                            updateby: agentDetails?.userId ?? '',
                        })
                    }}
                    disabled={isApiFetching}
                >
                    <Stack
                        gap={0.5}
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                    >
                        <Typography variant="body1" fontWeight="700">
                            {/* {`₹${offer.monthlyPremium.toLocaleString('en-IN')}`} */}
                            {`₹${offer.finalPremium}`}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                fontSize: '11px',
                                fontWeight: 300,
                                textTransform: 'initial',
                            }}
                        >
                            (Inc. GST)
                        </Typography>
                    </Stack>
                    {isApiFetching && (
                        <CircularProgress color="secondary" size="20px" />
                    )}
                </Button>
            </Box>
        </Card>
    )
}
