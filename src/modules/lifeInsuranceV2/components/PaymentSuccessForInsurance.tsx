import { Check, Close, CopyAllOutlined, Download } from '@mui/icons-material'
import {
    Box,
    Button,
    Dialog,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useMemo } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { QuotationPaymentSuccess } from 'src/modules/lifeInsurance/components/QuotationPaymentSuccess'
import { useGenerateQuotationPDFMutation } from 'src/modules/lifeInsurance/hooks'
import { useCountryContext, useCustomerContext } from 'src/providers'
import { IQuotationDetailList } from 'src/utilities'

enum COMPONENT_TYPE_ENUM {
    completed_by_now = 'completed_by_now',
    only_pf_submitted = 'only_pf_submitted',
    completed_by_later = 'completed_by_later',
    only_amount_paid = 'only_amount_paid',
}

interface IPaymentSuccessForLifeProps {
    quotationData: IQuotationDetailList | null
    quotationDataOutputStringObj: Record<string, string>
}

export function PaymentSuccessForInsurance({
    quotationData,
    quotationDataOutputStringObj,
}: IPaymentSuccessForLifeProps) {
    const navigate = useNavigate()
    const theme = useTheme()
    const { symbol } = useCountryContext()

    const { customerData } = useCustomerContext()
    const [searchParams, setSearchParams] = useSearchParams()
    const { isMobile } = useViewPort()
    const { quotationId } = useParams()
    const isPaymentDone = searchParams.get('isPaymentDone')
    const isPFSubmitted = searchParams.get('isPFSubmitted')
    const isPayedVia = searchParams.get('isPayedVia')
    const proposalId = searchParams.get('proposalId')
    const productId = searchParams.get('productId')
    const isPaying = searchParams.get('isPaying')
    const paymentId = searchParams.get('paymentId') ?? 'paymentId'
    const generateQuotationPDF = useGenerateQuotationPDFMutation()

    const isOpen = isPaying !== 'true' && (!!isPaymentDone || !!isPFSubmitted)

    const currentComponentType = useMemo(() => {
        if (isPaymentDone === 'true' && isPFSubmitted === 'true') {
            if (isPayedVia === 'later')
                return COMPONENT_TYPE_ENUM.completed_by_later
            return COMPONENT_TYPE_ENUM.completed_by_now
        }
        if (isPFSubmitted === 'true')
            return COMPONENT_TYPE_ENUM.only_pf_submitted
        if (isPaymentDone === 'true')
            return COMPONENT_TYPE_ENUM.only_amount_paid
    }, [isPFSubmitted, isPayedVia, isPaymentDone])

    const onPaymentOptionClick = () => {
        searchParams.set('isPaying', 'true')
        setSearchParams(searchParams)
    }

    const heading = useMemo(() => {
        switch (currentComponentType) {
            case COMPONENT_TYPE_ENUM.completed_by_now:
                return 'Form Submitted Successfully'
            case COMPONENT_TYPE_ENUM.only_pf_submitted:
                return 'Proposal Submitted Successfully'
            case COMPONENT_TYPE_ENUM.completed_by_later:
                return 'Payment Successful!'
            default:
                return ''
        }
    }, [currentComponentType])
    const productName = useMemo(
        () => quotationDataOutputStringObj.ProductName ?? 'product name',
        [quotationDataOutputStringObj]
    )

    if (currentComponentType === COMPONENT_TYPE_ENUM.only_amount_paid) {
        return <QuotationPaymentSuccess openDialog onClose={() => {}} />
    }

    return (
        <Dialog
            open={isOpen}
            fullScreen={isMobile}
            PaperProps={{ sx: { bgcolor: 'background.default' } }}
        >
            <Header
                disableBack
                options={{
                    text: {
                        title: 'Proposal Form',
                        subtitle: `#${proposalId} | ${customerData?.fullName}`,
                    },
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => {
                            navigate('/sell')
                        },
                    },
                }}
            />
            <Stack p={2} flex={1} justifyContent="space-between">
                <Stack textAlign="center" justifyContent="center" flex={1}>
                    <Stack
                        sx={{
                            borderRadius: '50%',
                            my: 2,
                            alignSelf: 'center',
                            height: 100,
                            width: 100,
                            backgroundColor: '#00BF4D',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <Check fontSize="large" />
                    </Stack>
                    <Box fontSize={24} fontWeight="fontWeightBold" mb={4}>
                        {heading}
                    </Box>
                    {currentComponentType ===
                        COMPONENT_TYPE_ENUM.completed_by_later && (
                        <Stack>
                            <Typography variant="h6">
                                {`Amount: ${symbol} ${quotationData?.premiumtocollect}`}{' '}
                                paid
                            </Typography>
                            <Stack
                                direction="row"
                                gap={2}
                                justifyContent="center"
                                m={2}
                            >
                                <Typography variant="h6">{`Payment Id: #${paymentId}`}</Typography>
                                <CopyAllOutlined />
                            </Stack>
                        </Stack>
                    )}
                    <Stack gap={1}>
                        <Typography variant="h6">
                            {`Quotation Id: ${quotationId}`}
                        </Typography>
                        <Typography variant="h6">
                            {`Proposal Id: ${proposalId}`}
                        </Typography>
                    </Stack>
                </Stack>
                {/* <Box
                        sx={{
                            backgroundColor: theme.palette.background.paper,
                            p: 2,
                            borderRadius: 5,
                            marginBottom: 2,
                        }}
                    >
                        <Box
                            component="img"
                            src="/assets/images/logo.svg"
                            height={50}
                            width={100}
                            sx={{
                                objectFit: 'contain',
                                objectPosition: 'center',
                            }}
                            bgcolor="common.white"
                            borderRadius={3}
                        />
                        <Box
                            display="flex"
                            alignContent="center"
                            alignItems="center"
                            mb={2}
                        >
                            <Box flexShrink={1} pt={0.5}>
                                <ShieldOutlined />
                            </Box>
                            <Typography flexGrow={1} pl={1}>
                                {productName}
                            </Typography>
                        </Box>
                    </Box> */}
                {currentComponentType ===
                COMPONENT_TYPE_ENUM.only_pf_submitted ? (
                    <Box
                        sx={{
                            backgroundColor: theme.palette.background.paper,
                            p: 2,
                            borderRadius: 5,
                            marginTop: 2,
                        }}
                    >
                        <Typography sx={{ marginBottom: 2 }}>
                            {`Please advise ${customerData?.firstName} to make the payment at his
                                earliest convenience.`}
                        </Typography>
                        <Typography
                            component="span"
                            fontWeight="fontWeightBold"
                        >
                            {`${quotationData?.premiumtocollect} / M`}
                        </Typography>
                        <Typography component="span" fontSize={13}>
                            (inc. taxes)
                        </Typography>
                        <Typography sx={{ marginBottom: 2 }}>
                            Payable Premium
                        </Typography>
                        <Button
                            variant="contained"
                            fullWidth
                            onClick={onPaymentOptionClick}
                        >
                            Payment Option
                        </Button>
                    </Box>
                ) : (
                    <Stack
                        sx={{
                            backgroundColor: theme.palette.background.paper,
                            p: 2,
                            borderRadius: 5,
                            marginTop: 2,
                        }}
                    >
                        {[
                            'Quotation Doc',
                            'Proposal form',
                            'Payment Receipt',
                        ].map((item, index) => (
                            <Stack
                                key={item}
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                padding="8px 0"
                                borderBottom={index === 1 ? 1 : 0}
                                borderTop={index === 1 ? 1 : 0}
                            >
                                <Typography
                                    variant="h6"
                                    flexGrow={1}
                                    textTransform="uppercase"
                                >
                                    {item}
                                </Typography>
                                <IconButton
                                    onClick={() => {
                                        if (item === 'Quotation Doc')
                                            generateQuotationPDF(
                                                String(quotationId)
                                            )
                                    }}
                                >
                                    <Download />
                                </IconButton>
                            </Stack>
                        ))}
                    </Stack>
                )}
            </Stack>
        </Dialog>
    )
}
