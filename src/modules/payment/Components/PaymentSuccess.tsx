import { Check, InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Dialog,
    Fab,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCountryContext, useCustomerContext } from 'src/providers'
import { usePoliciesPayment } from '../Hooks'

interface IPaymentDialogProps {
    openDialog: boolean
    // onClose: () => void
}

export function QuotationPaymentSuccess({
    // onClose,
    openDialog,
}: IPaymentDialogProps) {
    const { customerId, quotationId, insuranceType } = useParams()
    const { customerData } = useCustomerContext()
    const { isMobile } = useViewPort()
    const { symbol } = useCountryContext()
    const navigate = useNavigate()
    const { quotationDetailsList, quotationDataOutputStringObj } =
        usePoliciesPayment()
    const [searchParams] = useSearchParams()
    const paymentId = searchParams.get('paymentId') ?? '#xxxx-xxxx'
    const { productId, proposalId } = useParams()

    const onProposalFill = () => {
        // if (!quotationId) {
        //     toast.error('quotationId not found')
        //     return
        // }
        // if (!productMaster?.ProductId) {
        //     toast.error('productId not found')
        //     return
        // }
        searchParams.set('quotationId', quotationId ?? '')
        searchParams.set('productId', productId ?? '')
        navigate({
            pathname: `/${customerId}/${insuranceType}/proposal-form/${proposalId}`,
            search: searchParams.toString(),
        })
    }

    const productName =
        quotationDataOutputStringObj?.ProductName ?? insuranceType

    return (
        <Dialog
            open={openDialog}
            fullScreen={isMobile}
            PaperProps={{
                sx: { bgcolor: 'background.default' },
                'aria-label': 'payment-success',
            }}
        >
            <Header
                options={{
                    text: {
                        title: productName,
                        subtitle: `#${proposalId} | ${
                            customerData?.firstName ?? 'Dummy Name'
                        }`,
                    },
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                }}
                disableBack
            />
            <Stack gap={3} p={2} justifyContent="space-between" flex={1}>
                <Stack
                    alignItems="center"
                    gap={1}
                    flex={1}
                    justifyContent="center"
                >
                    <Fab
                        sx={{
                            height: 104,
                            width: 104,
                            backgroundColor: 'common.incomeLeft',
                            alignSelf: 'center',
                            mb: 1,
                        }}
                        aria-label="check"
                    >
                        <Check fontSize="large" />
                    </Fab>

                    <Typography
                        variant="body1"
                        fontSize={24}
                        mb={4}
                        fontWeight={700}
                    >
                        Payment Successful!
                    </Typography>
                    <Typography variant="body1" fontWeight={700}>
                        {`Amount: ${symbol} ${quotationDetailsList?.premiumtocollect} paid`}
                    </Typography>
                    <Typography variant="body1" fontWeight={700}>
                        {`Quotation Id: ${quotationDetailsList?.quotationid}`}
                    </Typography>
                    <Typography variant="body1" fontWeight={700}>
                        {`Proposal Id: ${proposalId}`}
                    </Typography>

                    <Stack direction="row" alignItems="center">
                        <Typography
                            variant="body1"
                            fontWeight={700}
                        >{`payment Id: #${paymentId}`}</Typography>
                        <IconButton
                            sx={{ py: 0 }}
                            onClick={() =>
                                navigator.clipboard.writeText(`${paymentId}`)
                            }
                            aria-label="contnet"
                        >
                            <Box
                                component="img"
                                src="/assets/icons/content_copy.svg"
                                alt="content_copy"
                            />
                        </IconButton>
                    </Stack>
                </Stack>
                <Button
                    onClick={onProposalFill}
                    variant="contained"
                    fullWidth
                    sx={{ justifySelf: 'flex-end' }}
                >
                    Fill Proposal Form
                </Button>
                {/* <Card
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        padding: 2,
                        borderRadius: 6,
                        gap: 2,
                    }}
                >
                    <Stack
                        alignItems="center"
                        direction="row"
                        justifyContent="space-between"
                    >
                        <Box
                            component="img"
                            src="/assets/images/logo.svg"
                            height={50}
                            width={80}
                            sx={{
                                objectFit: 'contain',
                                objectPosition: 'center',
                            }}
                            bgcolor="common.white"
                            borderRadius={3}
                        />
                        <Stack direction="row">
                            <IconButton>
                                <Box
                                    component="img"
                                    src="/assets/icons/play_circle.svg"
                                />
                            </IconButton>
                            <Divider orientation="vertical" />
                            <IconButton>
                                <Box
                                    component="img"
                                    src="/assets/icons/download.svg"
                                />
                            </IconButton>
                        </Stack>
                    </Stack>
                    <Stack
                        justifyContent="space-between"
                        direction="row"
                        gap={1}
                    >
                        <Typography variant="h6">{productName}</Typography>
                        <Typography variant="h6">
                            {formatCurrency(
                                quotationDetailsList?.premiumtocollect ?? 0,
                                {
                                    notation: 'compact',
                                },
                                'IN'
                            )}
                            / M
                        </Typography>
                    </Stack>
                    <PlanInfo
                        claimSettlement={claimSettlement}
                        coverage={Number(
                            quotationDataOutputStringObj?.SumAssured
                        )}
                        policyTerm={Number(
                            quotationDataOutputStringObj?.PolicyTerm
                        )}
                        premiumPaymentTerm={Number(
                            quotationDataOutputStringObj?.PremiumPaymentTerm
                        )}
                    />
                    {!!ridersData?.length && (
                        <>
                            <Divider />
                            <Typography variant="body2" fontWeight={700}>
                                +{ridersData.length} Addons
                            </Typography>
                        </>
                    )}
                </Card> */}

                {/* <Stack direction="row" justifyContent="space-between">
                    <Button
                        startIcon={
                            <Box
                                component="img"
                                src="/assets/icons/download.svg"
                            />
                        }
                        variant="text"
                    >
                        Quotation Doc
                    </Button>
                    <Divider orientation="vertical" />
                    <Button
                        startIcon={
                            <Box
                                component="img"
                                src="/assets/icons/download.svg"
                            />
                        }
                        variant="text"
                    >
                        Payment Receipt
                    </Button>
                </Stack> */}
            </Stack>
        </Dialog>
    )
}

// interface IPlanInfo {
//     coverage: number
//     claimSettlement: number
//     premiumPaymentTerm: number
//     policyTerm: number
// }

// const PlanInfo = ({
//     claimSettlement,
//     coverage,
//     policyTerm,
//     premiumPaymentTerm,
// }: IPlanInfo) => {
//     const { formatCurrency } = useCountryContext()
//     return (
//         <Stack gap={1.5}>
//             <Stack direction="row" gap={1} className="chip-container">
//                 {['Trending', 'Waiver of Premium on Disability'].map(
//                     (tag, index) => (
//                         <Fragment key={tag}>
//                             {index !== 0 && (
//                                 <Divider
//                                     orientation="vertical"
//                                     color="secondary"
//                                 />
//                             )}
//                             <Typography
//                                 variant="body2"
//                                 fontSize={11}
//                                 color="common.lightgrey"
//                             >
//                                 {tag}
//                             </Typography>
//                         </Fragment>
//                     )
//                 )}
//             </Stack>
//             <CustomGrid>
//                 <Stack gap={0.5}>
//                     <Typography
//                         variant="body2"
//                         fontSize={11}
//                         color="common.lightgrey"
//                     >
//                         Coverage
//                     </Typography>
//                     <Typography variant="body2" fontWeight={700}>
//                         {formatCurrency(coverage, {
//                             notation: 'compact',
//                         })}
//                         / M
//                     </Typography>
//                 </Stack>
//                 <Stack gap={0.5} className="coverage-upto">
//                     <Typography
//                         variant="body2"
//                         fontSize={11}
//                         color="common.lightgrey"
//                     >
//                         Coverage upto
//                     </Typography>
//                     <Typography variant="body2" fontWeight={700}>
//                         {getValueToDisplay(policyTerm)} Years
//                     </Typography>
//                 </Stack>

//                 <Stack gap={0.5}>
//                     <Typography
//                         variant="body2"
//                         fontSize={11}
//                         color="common.lightgrey"
//                     >
//                         Claim Settled
//                     </Typography>
//                     <Typography variant="body2" fontWeight={700}>
//                         {claimSettlement}%
//                     </Typography>
//                 </Stack>
//                 <Stack gap={0.5}>
//                     <Typography
//                         variant="body2"
//                         fontSize={11}
//                         color="common.lightgrey"
//                     >
//                         Premium Paying Term
//                     </Typography>
//                     <Typography variant="body2" fontWeight={700}>
//                         {getValueToDisplay(premiumPaymentTerm)} Years
//                     </Typography>
//                 </Stack>
//                 <Stack gap={0.5}>
//                     <Typography
//                         variant="body2"
//                         fontSize={11}
//                         color="common.lightgrey"
//                     >
//                         Max Tenure Limit
//                     </Typography>
//                     <Typography variant="body2" fontWeight={700}>
//                         {getValueToDisplay(policyTerm)} Years
//                     </Typography>
//                 </Stack>
//             </CustomGrid>
//         </Stack>
//     )
// }
// const CustomGrid = styled(Box)(({ theme }) => ({
//     display: 'grid',
//     gridTemplateColumns: 'repeat(3, minmax(52px, auto))',
//     gap: theme.spacing(2),
//     '.coverage-upto': {
//         gridColumnEnd: 'span 2',
//     },
// }))
