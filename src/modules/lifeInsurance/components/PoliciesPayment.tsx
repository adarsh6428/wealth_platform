import { InfoOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { Container, Stack, Typography } from '@mui/material'
import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { PaymentSuccessForLife } from 'src/modules/lifeInsuranceV2'
import { MotorInsurancePayment } from 'src/modules/motorInsurance'
import {
    useCustomerContext,
    useLifeInsuranceQuotationContext,
} from 'src/providers'
import { usePoliciesPayment } from 'src/providers/lifeInsuranceQuotation/hooks'

export const PoliciesPayment = () => {
    const navigate = useNavigate()
    const { customerData, userAge } = useCustomerContext()
    const { productMaster } = useLifeInsuranceQuotationContext()
    const smokingStatus = customerData?.smokingStatus
        ? 'Smoking'
        : 'Non Smoking'
    const { insuranceType } = useParams()
    const title = useMemo(() => {
        if (insuranceType === 'motor-insurance') {
            return 'Motor Insurance'
        }
        if (insuranceType === 'life-insurance') {
            return 'Life Insurance'
        }
        return 'Health Insurance'
    }, [insuranceType])

    const {
        quotationDetailsList,
        displayRazorpay,
        openPaymentDialog,
        setOpenPaymentDialog,
        openPaymenSuccessDialog,
        setOpenPaymenSuccessDialog,
        openMotorPaymenSuccessDialog,
        setOpenMotorPaymenSuccessDialog,
        productValuePairs,
        quotationDataOutputStringObj,
    } = usePoliciesPayment()

    return (
        <Container sx={{ px: 0 }}>
            <Header
                options={{
                    text: {
                        title: productMaster?.ProductName ?? title,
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
                    Payment Amount: ₹{' '}
                    {Math.ceil(quotationDetailsList?.premiumtocollect ?? 0)}
                </Typography>
                <LoadingButton
                    sx={{
                        borderRadius: 1,
                        border: '1px solid #475569',
                        textAlign: 'center',
                        p: 2,
                        color: 'white',
                    }}
                    variant="text"
                    onClick={displayRazorpay}
                >
                    Internet Banking
                </LoadingButton>
            </Stack>

            <PaymentSuccessForLife
                quotationData={quotationDetailsList}
                quotationDataOutputStringObj={quotationDataOutputStringObj}
            />

            <MotorInsurancePayment
                openDialog={openMotorPaymenSuccessDialog}
                onClose={() => {
                    setOpenMotorPaymenSuccessDialog(false)
                }}
            />
        </Container>
    )
}
