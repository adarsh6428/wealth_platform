import {
    Check,
    Close,
    CopyAllOutlined,
    Download,
    Image,
    ShieldOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Container,
    Dialog,
    Divider,
    Grid,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import { useCustomerContext } from 'src/providers'

interface IPaymentDialogProps {
    openDialog: boolean
    onClose: () => void
}

export function PaymentSuccess({ openDialog, onClose }: IPaymentDialogProps) {
    const navigate = useNavigate()
    const theme = useTheme()
    const { paymentStatus } = useCustomerStore()
    const isPayment = paymentStatus === 'paid'
    const { customerData } = useCustomerContext()
    const [searchParams] = useSearchParams()
    const { isMobile } = useViewPort()

    const onPayment = () => {
        navigate(
            `/${customerData?.customerId}/life-insurance/policies/${searchParams.get('productId')}/pay-premium/${searchParams.get('quotationId')}`
        )
        // setIsPayment(true)
    }
    return (
        <Dialog
            open={openDialog}
            fullScreen={isMobile}
            PaperProps={{ sx: { bgcolor: 'background.default' } }}
        >
            <Container sx={{ px: 0 }}>
                <Header
                    disableBack
                    options={{
                        text: {
                            title: 'Proposal Form',
                            subtitle: `#${customerData?.mobileNo} | ${customerData?.fullName}`,
                        },
                        icon: {
                            secondary: <Close />,
                        },
                        iconAction: {
                            secondary: () =>
                                navigate(
                                    '/life-insurance/additional-documents'
                                ),
                        },
                    }}
                />
                <Stack px={2} pb={5}>
                    <Box
                        display="flex"
                        flexDirection="column"
                        textAlign="center"
                        justifyContent="center"
                        justifyItems="center"
                    >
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
                            <Check sx={{}} />
                        </Stack>
                        <Box fontSize={24} fontWeight="fontWeightBold">
                            {isPayment
                                ? 'Payment Successful!'
                                : 'Proposal Submitted Successfully!'}
                        </Box>
                        {isPayment && <Box>amount paid</Box>}
                        {/* {isPayment && <Box>Rs.929 paid</Box>} */}
                        <Box>
                            <Box
                                display="flex"
                                alignItems="center"
                                alignContent="center"
                                justifySelf="center"
                                justifyContent="center"
                            >
                                <Box>{`#${customerData?.mobileNo}`}</Box>
                                <Box pt={1}>
                                    <CopyAllOutlined />
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                    <Box
                        sx={{
                            backgroundColor: theme.palette.background.paper,
                            p: 2,
                            borderRadius: 5,
                            marginBottom: 2,
                        }}
                    >
                        <Image />
                        <Box
                            display="flex"
                            alignContent="center"
                            alignItems="center"
                            mb={2}
                        >
                            <Box flexShrink={1} pt={0.5}>
                                <ShieldOutlined />
                            </Box>
                            <Box flexGrow={1} pl={1}>
                                HDFC Click 2 Protect Super Life
                            </Box>
                        </Box>
                        <Grid container spacing={2} sx={{ marginBottom: 2 }}>
                            <Grid item xs={6}>
                                <Box fontSize={13}>Premium Paying term</Box>
                                <Box fontWeight="fontWeightBold">10 Years</Box>
                            </Grid>
                            <Grid item xs={3}>
                                <Box fontSize={13}>Coverage</Box>
                                <Box fontWeight="fontWeightBold">2 CR</Box>
                            </Grid>
                            <Grid item xs={3}>
                                <Box fontSize={13}>Cover upto</Box>
                                <Box fontWeight="fontWeightBold">50 Years</Box>
                            </Grid>
                        </Grid>
                        <Divider sx={{ borderColor: 'white' }} />
                        <Box
                            display="flex"
                            alignContent="center"
                            alignItems="center"
                            my={1}
                        >
                            <Box flexShrink={1} pt={0.5}>
                                <ShieldOutlined />
                            </Box>
                            <Box flexGrow={1} pl={1}>
                                Critical Illness
                            </Box>
                        </Box>
                        <Box
                            display="flex"
                            alignContent="center"
                            alignItems="center"
                        >
                            <Box flexShrink={1} pt={0.5}>
                                <ShieldOutlined />
                            </Box>
                            <Box flexGrow={1} pl={1}>
                                Accidental Disablity
                            </Box>
                        </Box>
                    </Box>
                    <Box
                        sx={{
                            backgroundColor: theme.palette.background.paper,
                            p: 2,
                            borderRadius: 5,
                            marginTop: 2,
                            textAlign: 'center',
                        }}
                    >
                        {`${customerData?.firstName} will now receive further communication from HDFC
                    within 2-3 business days`}
                    </Box>
                    {!isPayment ? (
                        <Box
                            sx={{
                                backgroundColor: theme.palette.background.paper,
                                p: 2,
                                borderRadius: 5,
                                marginTop: 2,
                            }}
                        >
                            <Typography sx={{ marginBottom: 2 }}>
                                Please advised Rohan to make the payment at his
                                earliest convenience.
                            </Typography>
                            <Typography
                                component="span"
                                fontWeight="fontWeightBold"
                            >
                                6,505 / M
                            </Typography>
                            <Typography component="span" fontSize={13}>
                                (inc. taxes)
                            </Typography>
                            <Typography sx={{ marginBottom: 2 }}>
                                Payble Premium
                            </Typography>
                            <Button
                                variant="contained"
                                fullWidth
                                onClick={onPayment}
                            >
                                Payment Option
                            </Button>
                        </Box>
                    ) : (
                        <Box
                            sx={{
                                backgroundColor: theme.palette.background.paper,
                                p: 2,
                                borderRadius: 5,
                                marginTop: 2,
                            }}
                        >
                            <Box
                                display="flex"
                                alignContent="center"
                                alignItems="center"
                            >
                                <Typography
                                    variant="h6"
                                    flexGrow={1}
                                    textTransform="uppercase"
                                >
                                    Quotation Doc
                                </Typography>
                                <Box flexShrink={1} p={1}>
                                    <Download />
                                </Box>
                            </Box>
                            <Box
                                display="flex"
                                alignContent="center"
                                alignItems="center"
                                borderBottom={1}
                                borderTop={1}
                                py={1}
                            >
                                <Typography
                                    variant="h6"
                                    flexGrow={1}
                                    textTransform="uppercase"
                                >
                                    Proposal form
                                </Typography>
                                <Box flexShrink={1} p={1}>
                                    <Download />
                                </Box>
                            </Box>
                            <Box
                                display="flex"
                                alignContent="center"
                                alignItems="center"
                            >
                                <Typography
                                    variant="h6"
                                    flexGrow={1}
                                    textTransform="uppercase"
                                >
                                    Payment Receipt
                                </Typography>
                                <Box flexShrink={1} p={1}>
                                    <Download />
                                </Box>
                            </Box>
                        </Box>
                    )}
                </Stack>
            </Container>
        </Dialog>
    )
}
