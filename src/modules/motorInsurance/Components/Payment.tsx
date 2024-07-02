import {
    Check,
    Close,
    ContentCopy,
    FileDownloadOutlined,
    ShieldOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import {
    createSearchParams,
    useNavigate,
    useParams,
    useSearchParams,
} from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useGenerateProposalForm } from 'src/modules/lifeInsurance/hooks'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'
import { ISaveApplication } from 'src/utilities'

interface IPaymentDialogProps {
    openDialog: boolean
    onClose: () => void
}

export const MotorInsurancePayment = ({
    openDialog,
    onClose,
}: IPaymentDialogProps) => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()
    const { customerId, productId, quotationId } = useParams()
    const [searchParams] = useSearchParams()
    const { postSaveApplication } = useGenerateProposalForm()
    const { isMobile } = useViewPort()
    const isProposalFormSubmitted = searchParams.get('isProposalFormSubmitted')
    const { vehicleData } = useMotorInsuranceContext()
    console.log(vehicleData)

    const onProposalFill = () => {
        postSaveApplication.mutate(undefined, {
            onSuccess: (res) => {
                const response = res.data?.response as ISaveApplication[]
                const proposalId = response?.find(
                    ({ proposaluniqueid }) => !!proposaluniqueid
                )?.proposaluniqueid
                if (!proposalId) return
                navigate({
                    pathname: `/${customerId}/motor-insurance/proposal-form/${proposalId}`,
                    search: createSearchParams({
                        productId: (productId ?? '').toString(),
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
                disableBack
                options={{
                    text: {
                        title: !isProposalFormSubmitted
                            ? 'Motor Insurance'
                            : 'Proposal Form',
                        subtitle: `#249829-39401 | ${customerData?.firstName} ${customerData?.lastName}`,
                    },
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => navigate(-1),
                    },
                }}
            />

            <Container>
                <Stack gap={3} mt={2}>
                    <Stack gap={2} alignItems="center">
                        <IconButton
                            sx={{
                                width: '120px',
                                height: '120px',
                                backgroundColor: 'common.themeBgGreen',
                            }}
                        >
                            <Check />
                        </IconButton>
                        <Stack gap={0.8} alignItems="center">
                            <Typography variant="h4">
                                Payment Successful
                            </Typography>
                            <Typography variant="body1">₹3,800 paid</Typography>
                        </Stack>
                        <Stack gap={1} direction="row">
                            <Typography variant="body1">
                                #249829-39401
                            </Typography>
                            <ContentCopy sx={{ color: 'info.light' }} />
                        </Stack>
                    </Stack>
                    <Card sx={{ p: 2, borderRadius: 4 }}>
                        <Stack gap={1.5}>
                            <Box
                                component="img"
                                // src={`/assets/images/MotorInsurance/${searchParams.get('productId')}.jpg`}
                                src={`/assets/images/MotorInsurance/${productId}.jpg`}
                                sx={{ width: '100px', borderRadius: 3 }}
                            />
                            <Stack direction="row" gap={0.5}>
                                <ShieldOutlined />
                                <Typography variant="h6">
                                    Motor Insurance Policy
                                </Typography>
                            </Stack>
                            <Stack gap={2} flexDirection="row">
                                <Stack gap={0.5} flex={1}>
                                    <Typography
                                        variant="body2"
                                        fontSize="11px"
                                        color="common.lightgrey"
                                    >
                                        Vehicle
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                    >
                                        {searchParams.get('make')}{' '}
                                        {searchParams.get('model')}
                                    </Typography>
                                </Stack>
                                <Stack gap={0.5} flex={1}>
                                    <Typography
                                        variant="body2"
                                        fontSize="11px"
                                        color="common.lightgrey"
                                    >
                                        IDV
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                    >
                                        ₹{searchParams.get('idvAmout')}
                                    </Typography>
                                </Stack>
                            </Stack>
                        </Stack>
                    </Card>
                    {!isProposalFormSubmitted && (
                        <Button
                            onClick={onProposalFill}
                            variant="contained"
                            fullWidth
                        >
                            Fill Proposal Form
                        </Button>
                    )}
                    <Card sx={{ p: 2, borderRadius: 4 }}>
                        <Stack gap={2}>
                            <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <Typography variant="body2" fontWeight={700}>
                                    POLICY DOC
                                </Typography>
                                <IconButton sx={{ p: 0, color: 'info.light' }}>
                                    <FileDownloadOutlined
                                        sx={{ fontSize: '24px' }}
                                    />
                                </IconButton>
                            </Stack>
                            <Divider sx={{ backgroundColor: 'common.white' }} />
                            <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <Typography variant="body2" fontWeight={700}>
                                    PAYMENT RECEIPT
                                </Typography>
                                <IconButton sx={{ p: 0, color: 'info.light' }}>
                                    <FileDownloadOutlined
                                        sx={{ fontSize: '24px' }}
                                    />
                                </IconButton>
                            </Stack>
                        </Stack>
                    </Card>
                </Stack>
            </Container>
        </Dialog>
    )
}
