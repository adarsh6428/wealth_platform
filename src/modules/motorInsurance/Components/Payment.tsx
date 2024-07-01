import {
    Check,
    Close,
    ContentCopy,
    FileDownloadOutlined,
    ShieldOutlined,
} from '@mui/icons-material'
import {
    Box,
    Card,
    Container,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'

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
    const [searchParams] = useSearchParams()
    const { isMobile } = useViewPort()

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
                        title: 'Proposal Form',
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
                                src={`/assets/images/MotorInsurance/${searchParams.get('productId')}.jpg`}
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
