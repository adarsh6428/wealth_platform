import { InfoOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { Container, Stack, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import {
    useCustomerContext,
    useLifeInsuranceQuotationContext,
} from 'src/providers'
import { usePoliciesPayment } from 'src/providers/lifeInsuranceQuotation/hooks'
import { QuotationPaymentSuccess } from './QuotationPaymentSuccess'

export const PoliciesPayment = () => {
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { customerData, userAge } = useCustomerContext()
    // const { quotationId } = useCustomerStore()
    const { productMaster } = useLifeInsuranceQuotationContext()
    const smokingStatus = customerData?.smokingStatus
        ? 'Smoking'
        : 'Non Smoking'
    const {
        quotationDetailsList,
        displayRazorpay,
        openPaymentDialog,
        setOpenPaymentDialog,
    } = usePoliciesPayment()
    // console.log(quotationDetailsList)

    return (
        <Container sx={{ px: 0 }}>
            <Header
                options={{
                    text: {
                        title:
                            productMaster?.ProductName ?? 'Life insurance Plan',
                        subtitle: `${customerData?.firstName} ${customerData?.lastName ?? ''} - ${userAge}${customerData?.gender?.toUpperCase()} - ${smokingStatus} - 20L`,
                    },
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                    iconAction: {
                        secondary: () => navigate(-1),
                    },
                }}
                disableBack
            />
            <Stack p={2} gap={2} mt={2}>
                <Typography
                    variant="h6"
                    color="common.wants"
                    sx={{
                        borderRadius: 1,
                        border: '1px solid #f1807e',
                        textAlign: 'center',
                        backgroundColor: '#2a1c1f',
                        p: 2,
                    }}
                >
                    Payment Amount: ₹ {quotationDetailsList?.grosspremium}
                </Typography>
                <LoadingButton
                    sx={{
                        borderRadius: 1,
                        border: '1px solid #475569',
                        textAlign: 'center',
                        p: 2,
                        color: 'white',
                    }}
                    // loading={}
                    variant="text"
                    onClick={displayRazorpay}
                >
                    Internet Banking
                </LoadingButton>
            </Stack>

            <QuotationPaymentSuccess
                openDialog={openPaymentDialog}
                onClose={() => {
                    setOpenPaymentDialog(false)
                    // navigate(`/${customerId}/proposal-form/${proposalId}`)
                }}
            />
        </Container>
    )
}
