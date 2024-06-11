import { ExpandMoreOutlined } from '@mui/icons-material'
import { Box, Button, Card, Collapse, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useVehicle } from '../hooks'

interface IOfferMotor {
    productid: string
    productname: string
    companyid: number
    comapnyname: string
}

export const MotorOfferCard = ({ offer }: { offer: IOfferMotor }) => {
    const [isMoreAddOnsOpen, setIsMoreAddOnsOpen] = useState<boolean>(false)
    const { customerId } = useParams()
    const { productMasterList, motorPremiumMasterList } = useVehicle()
    console.log(productMasterList, motorPremiumMasterList, '---------------->')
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
                        src="https://picsum.photos/100/50"
                        sx={{ borderRadius: 2 }}
                    />
                    <Stack gap={0.5} alignItems="flex-end">
                        <Typography variant="body2" fontSize="11px">
                            IDV
                        </Typography>
                        <Typography variant="body1" fontWeight="700">
                            {/* ₹{offer.insurancePrice.toLocaleString('en-IN')} */}
                            Dummmay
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
                        {/* {
                            Object.values(offer.addOns).filter(
                                (cost) => cost > 0 && cost !== offer.addOns.Base
                            ).length
                        } */}
                        {'/5 Add-ons Added '}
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
                    {motorPremiumMasterList?.additionalField?.map(
                        (ele, index) => (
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
                        )
                    )}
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
                        letest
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
