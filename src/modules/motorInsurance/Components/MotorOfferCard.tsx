import { ExpandMoreOutlined } from '@mui/icons-material'
import { Box, Button, Card, Collapse, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

interface AdditionalField {
    keyName: string
    keyInput: string | null
    keyOutput: string
    keyCaption: string
    keyTooltip: string
    keyCategory: string
    isApplicable: string
    isMandatory: string
    isSelected: string
}

interface IOfferMotor {
    productID: string
    idvAmout: string | null
    minIDVAmout: string | null
    maxIDVAmount: string | null
    netPremium: string
    gst: string
    grossPremium: string
    uniqueTransationID: string | null
    finalPremium: string | null
    additionalField: AdditionalField[]
}

export const MotorOfferCard = ({ offer }: { offer: IOfferMotor }) => {
    const [isMoreAddOnsOpen, setIsMoreAddOnsOpen] = useState<boolean>(false)
    const { customerId } = useParams()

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
                            ₹{offer?.idvAmout}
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
                            offer?.additionalField?.filter(
                                (cost) => cost.isApplicable !== '0'
                            ).length
                        }
                        {`/${offer?.additionalField.length} Add-ons Added `}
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
                    {offer?.additionalField?.map((ele, index) => (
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
                                    : `₹${parseInt(ele.keyOutput, 10).toLocaleString('en-IN')}`}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </Collapse>

            <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2, backgroundColor: 'primary.dark' }}
                href={`/${customerId}/motor-insurance/payment`}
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
            </Button>
        </Card>
    )
}
