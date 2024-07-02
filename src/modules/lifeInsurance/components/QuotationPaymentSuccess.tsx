import { Check, InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Dialog,
    Divider,
    Fab,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { Fragment } from 'react'
import { createSearchParams, useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerStore } from 'src/modules/addClient/hooks'
import {
    useCountryContext,
    useCustomerContext,
    useLifeInsuranceQuotationContext,
} from 'src/providers'
import { usePoliciesPayment } from 'src/providers/lifeInsuranceQuotation/hooks'
import { ISaveApplication } from 'src/utilities'
import { getValueToDisplay } from '../helper'
import { useGenerateProposalForm, useGeneratedBIData } from '../hooks'

const paymentId = '#249829-39401'
const claimSettlment = 99.3

interface IPaymentDialogProps {
    openDialog: boolean
    onClose: () => void
}

export function QuotationPaymentSuccess({
    onClose,
    openDialog,
}: IPaymentDialogProps) {
    const { customerId, insuranceType } = useParams()
    const { productMaster } = useLifeInsuranceQuotationContext()
    const { customerData } = useCustomerContext()
    const { isMobile } = useViewPort()
    const { symbol, formatCurrency } = useCountryContext()
    const { planData, ridersData } = useGeneratedBIData()
    const { postSaveApplication } = useGenerateProposalForm()
    const { quotationId } = useCustomerStore()
    const navigate = useNavigate()
    const { quotationDetailsList } = usePoliciesPayment()
    console.log(insuranceType)

    const onProposalFill = () => {
        postSaveApplication.mutate(undefined, {
            onSuccess: (res) => {
                const response = res.data?.response as ISaveApplication[]
                const proposalId = response?.find(
                    ({ proposaluniqueid }) => !!proposaluniqueid
                )?.proposaluniqueid
                if (!proposalId) return
                navigate({
                    pathname: `/${customerId}/life-insurance/proposal-form/${proposalId}`,
                    search: createSearchParams({
                        productId: (productMaster?.ProductId ?? '').toString(),
                        quotationId: (quotationId ?? '').toString(),
                    })?.toString(),
                })
            },
        })
    }
    return (
        <Dialog
            open={openDialog}
            fullScreen={isMobile}
            PaperProps={{ sx: { bgcolor: 'background.default' } }}
        >
            <Header
                options={{
                    text: {
                        title:
                            productMaster?.ProductName ?? 'Life Insurance Plan',
                        subtitle: `${paymentId} | ${
                            customerData?.firstName ?? 'Dummy Name'
                        }`,
                    },
                    // iconAction: {
                    //     secondary: onClose,
                    // },
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                }}
                disableBack
            />
            <Stack mt={3} gap={3} px={2}>
                <Stack alignItems="center" gap={1}>
                    <Fab
                        sx={{
                            height: 104,
                            width: 104,
                            backgroundColor: 'common.incomeLeft',
                            alignSelf: 'center',
                            mb: 1,
                        }}
                    >
                        <Check fontSize="small" />
                    </Fab>

                    <Typography variant="h4">Payment Successful!</Typography>
                    <Typography variant="body1">
                        {symbol}
                        {quotationDetailsList?.netpremium} paid
                    </Typography>

                    <Stack direction="row" alignItems="center">
                        <Typography variant="body1">{paymentId}</Typography>
                        <IconButton
                            sx={{ py: 0 }}
                            onClick={() =>
                                navigator.clipboard.writeText(`${paymentId}`)
                            }
                        >
                            <Box
                                component="img"
                                src="/assets/icons/content_copy.svg"
                            />
                        </IconButton>
                    </Stack>
                </Stack>
                <Card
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
                            src="/assets/images/life-insurance-company.png"
                            height={50}
                            width={70}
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
                        <Typography
                            variant="h6"
                            sx={{ wordBreak: 'break-word' }}
                        >
                            {productMaster?.ProductName}
                        </Typography>
                        <Typography variant="h6">
                            {formatCurrency(
                                quotationDetailsList?.netpremium ?? 0,
                                {
                                    notation: 'compact',
                                }
                            )}
                            / M
                        </Typography>
                    </Stack>
                    <PlanInfo
                        claimSettlement={claimSettlment}
                        coverage={planData?.sumAssured}
                        policyTerm={planData?.policyTerm}
                        premiumPaymentTerm={planData?.premiumPaymentTerm}
                    />
                    {!!ridersData?.length && (
                        <>
                            <Divider />
                            <Typography variant="body2" fontWeight={700}>
                                +{ridersData.length} Addons
                            </Typography>
                        </>
                    )}
                </Card>

                <Button onClick={onProposalFill} variant="contained" fullWidth>
                    Fill Proposal Form
                </Button>

                <Stack direction="row" justifyContent="space-between">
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
                </Stack>
            </Stack>
        </Dialog>
    )
}

interface IPlanInfo {
    coverage: number
    claimSettlement: number
    premiumPaymentTerm: number
    policyTerm: number
}

const PlanInfo = ({
    claimSettlement,
    coverage,
    policyTerm,
    premiumPaymentTerm,
}: IPlanInfo) => {
    const { formatCurrency } = useCountryContext()
    return (
        <Stack gap={1.5}>
            <Stack direction="row" gap={1} className="chip-container">
                {['Trending', 'Waiver of Premium on Disability'].map(
                    (tag, index) => (
                        <Fragment key={tag}>
                            {index !== 0 && (
                                <Divider
                                    orientation="vertical"
                                    color="secondary"
                                />
                            )}
                            <Typography
                                variant="body2"
                                fontSize={11}
                                color="common.lightgrey"
                            >
                                {tag}
                            </Typography>
                        </Fragment>
                    )
                )}
            </Stack>
            <CustomGrid>
                <Stack gap={0.5}>
                    <Typography
                        variant="body2"
                        fontSize={11}
                        color="common.lightgrey"
                    >
                        Coverage
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                        {formatCurrency(coverage, {
                            notation: 'compact',
                        })}
                        / M
                    </Typography>
                </Stack>
                <Stack gap={0.5} className="coverage-upto">
                    <Typography
                        variant="body2"
                        fontSize={11}
                        color="common.lightgrey"
                    >
                        Coverage upto
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                        {getValueToDisplay(policyTerm)} Years
                    </Typography>
                </Stack>

                <Stack gap={0.5}>
                    <Typography
                        variant="body2"
                        fontSize={11}
                        color="common.lightgrey"
                    >
                        Claim Settled
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                        {claimSettlement}%
                    </Typography>
                </Stack>
                <Stack gap={0.5}>
                    <Typography
                        variant="body2"
                        fontSize={11}
                        color="common.lightgrey"
                    >
                        Premium Paying Term
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                        {getValueToDisplay(premiumPaymentTerm)} Years
                    </Typography>
                </Stack>
                <Stack gap={0.5}>
                    <Typography
                        variant="body2"
                        fontSize={11}
                        color="common.lightgrey"
                    >
                        Max Tenure Limit
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                        {getValueToDisplay(policyTerm)} Years
                    </Typography>
                </Stack>
            </CustomGrid>
        </Stack>
    )
}
const CustomGrid = styled(Box)(({ theme }) => ({
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(52px, auto))',
    gap: theme.spacing(2),
    '.coverage-upto': {
        gridColumnEnd: 'span 2',
    },
}))
