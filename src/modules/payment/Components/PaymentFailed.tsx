import { Cancel } from '@mui/icons-material'
import { Box, Button, Container, Typography } from '@mui/material'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import {
    useCustomerContext,
    useLifeInsuranceQuotationContext,
} from 'src/providers'

export function PaymentFailed() {
    const navigate = useNavigate()
    const { customerId, productId, quotationId, insuranceType } = useParams()
    const { productMaster } = useLifeInsuranceQuotationContext()
    const { customerData, userAge } = useCustomerContext()
    const [searchParams] = useSearchParams()
    const isPFSubmitted = searchParams.get('isPFSubmitted')
    const isPaying = searchParams.get('isPaying')
    const smokingStatus = customerData?.smokingStatus
        ? 'Smoking'
        : 'Non Smoking'
    let title
    if (insuranceType === 'motor-insurance') {
        title = 'Motor Insurance'
    } else if (insuranceType === 'life-insurance') {
        title = 'Life Insurance'
    } else {
        title = 'Health Insurance'
    }
    const { proposalId } = useParams()

    const headerSubTitle = `${customerData?.firstName} ${customerData?.lastName ?? ''}${
        insuranceType !== 'motor-insurance'
            ? ` - ${userAge}${customerData?.gender?.toUpperCase()} - ${smokingStatus} - 20L`
            : ''
    }`

    return (
        <Container sx={{ height: '100%', padding: 0, margin: 0 }}>
            {/* <Header
                options={{
                    text: {
                        title: 'Proposal Form',
                        subtitle: '#XXXXXXX-xxx | Rohan Sharma',
                    },
                }}
                disableBack
                centerAligned
            /> */}
            <Header
                options={{
                    text: {
                        title: productMaster?.ProductName ?? title,
                        subtitle: headerSubTitle,
                    },
                }}
                disableBack
            />
            <Box sx={{ padding: 2 }}>
                <Box
                    display="flex"
                    flexDirection="column"
                    alignContent="center"
                    alignItems="center"
                    justifyContent="center"
                    sx={{ height: '100%', textAlign: 'center', padding: 5 }}
                >
                    <Box>
                        <Cancel sx={{ fontSize: 150, color: 'red' }} />
                    </Box>
                    <Typography
                        fontSize={30}
                        fontWeight="fontWeightBold"
                        mb={2}
                    >
                        Payment Failed
                    </Typography>
                    <Typography>
                        Network connectivity issues were encountered during the
                        submisison process
                    </Typography>
                    <Typography mt={2} fontWeight="fontWeightBold">
                        PLease check your internet connection and try again
                        later.
                    </Typography>
                    <Button
                        // fullWidth
                        sx={{
                            marginTop: 5,
                            minWidth: '280px !important',
                            width: '100%',
                        }}
                        variant="contained"
                        onClick={() => {
                            const params = new URLSearchParams({
                                ...(isPFSubmitted && { isPFSubmitted }),
                                ...(isPaying && { isPaying }),
                            })
                            navigate(
                                `/${customerId}/${insuranceType}/products/${productId}/pay-premium/${quotationId}/${proposalId}?${params.toString()}`
                            )
                        }}
                    >
                        RETRY
                    </Button>
                </Box>
            </Box>
        </Container>
    )
}
