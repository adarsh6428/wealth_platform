import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import {
    Alert,
    Box,
    Card,
    Dialog,
    Divider,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { FC, PropsWithChildren, useMemo } from 'react'
import { useCountryContext } from 'src/providers'
import { ICustomerAllDetails, IVerifyOTP, Nullable } from 'src/utilities'
import { convertTimestamp } from 'src/utilities/helpers/dateStdToReqFormat'
import { maskEmail } from 'src/utilities/helpers/maskingData'
import { getInitials } from 'src/utilities/helpers/nameInitials'
import { CustomerAuthHeader } from './customerAuthHeader'

interface Props {
    open: boolean
    onClose?: () => void
    verifyOTPAPIResponse?: IVerifyOTP
    customerData: Nullable<ICustomerAllDetails>
}

export const TransactionSuccess: FC<PropsWithChildren<Props>> = ({
    open,
    onClose,
    verifyOTPAPIResponse,
    customerData,
}) => {
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()

    const { totalPurchase, totalRedeemtion } = useMemo(() => {
        const calculateTotal = (type: string) =>
            verifyOTPAPIResponse?.response?.reduce((total, item) => {
                if (item.orderType === type) {
                    return total + item.amount
                }
                return total
            }, 0) ?? 0
        const totalPurchase = calculateTotal('Purchase') ?? 0
        const totalRedeemtion = calculateTotal('Redemption') ?? 0

        return { totalPurchase, totalRedeemtion }
    }, [verifyOTPAPIResponse?.response])
    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullScreen
            PaperProps={{ sx: { backgroundColor: 'background.default' } }}
        >
            <TransactionSuccessPageStyled>
                <CustomerAuthHeader />
                <Stack sx={{ px: 2 }}>
                    <Card className="profile-box" sx={{ p: 2, my: 2 }}>
                        <Stack direction="row">
                            <Box component="div" className="avatar-container">
                                <Box>
                                    {!!customerData?.fullName &&
                                        getInitials(customerData.fullName)}
                                </Box>
                            </Box>
                            <Stack sx={{ ml: '5px' }}>
                                <Typography
                                    fontWeight="bold"
                                    variant="overline"
                                >
                                    {!!customerData?.fullName &&
                                        customerData.fullName}
                                </Typography>
                                <Typography variant="caption">
                                    {!!customerData?.emailId &&
                                        maskEmail(customerData.emailId)}
                                </Typography>
                            </Stack>
                        </Stack>
                    </Card>
                </Stack>
                <Stack sx={{ px: 2 }} gap={0.5} alignItems="center">
                    <Stack>
                        <CheckCircleIcon
                            // color={theme.palette.success.main}
                            sx={{
                                fontSize: '80px',
                                color: theme.palette.common.lightGreen2,
                            }}
                        />
                    </Stack>
                    <Typography variant="h5">Transactions placed!</Typography>
                    <Typography variant="caption">
                        {verifyOTPAPIResponse?.response?.[0]?.updatedAt
                            ? convertTimestamp(
                                  verifyOTPAPIResponse?.response[0].updatedAt
                              )
                            : ''}
                    </Typography>
                </Stack>
                {verifyOTPAPIResponse?.response?.map((item) => (
                    <Card
                        key={item.cartid}
                        sx={{
                            p: 2,
                            mx: 2,
                            my: 1,
                            backgroundColor: 'background.paper',
                            display: 'grid',
                            gap: 1,
                            borderRadius: 5,
                        }}
                    >
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            width="100%"
                        >
                            <Stack
                                direction="row"
                                gap={1}
                                flex={1}
                                alignItems="start"
                            >
                                <Stack flex={1}>
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Stack>
                                            <Typography
                                                variant="caption"
                                                fontWeight="bold"
                                            >
                                                Mutual Fund
                                            </Typography>
                                            <Typography
                                                variant="h6"
                                                width="98%"
                                            >
                                                {item.fundname}
                                            </Typography>
                                        </Stack>
                                        <Stack>
                                            <Typography
                                                variant="caption"
                                                textAlign="right"
                                                textTransform="capitalize"
                                            >
                                                {item.type}
                                            </Typography>
                                            <Typography
                                                variant="overline"
                                                textAlign="right"
                                            >
                                                {formatCurrency(item.amount)}
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                    {item.status === 'Failed' ? (
                                        <Alert
                                            sx={{
                                                padding: '0px 5px',
                                                wordBreak: 'break-word',
                                            }}
                                            severity="error"
                                        >
                                            <Typography component="span">
                                                {item.description}
                                            </Typography>
                                        </Alert>
                                    ) : (
                                        ''
                                    )}
                                    <Stack>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography variant="body2">
                                                Folio
                                            </Typography>
                                            <Typography
                                                variant="overline"
                                                textAlign="end"
                                            >
                                                {item.folionumber}
                                            </Typography>
                                        </Stack>
                                        {item?.type?.toUpperCase() ===
                                            'SIP' && (
                                            <>
                                                <Divider />
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                    alignItems="center"
                                                >
                                                    <Typography variant="body2">
                                                        SIP Start Date
                                                    </Typography>
                                                    <Typography
                                                        variant="overline"
                                                        textAlign="end"
                                                    >
                                                        {convertTimestamp(
                                                            item.sipStartDate
                                                        )}
                                                    </Typography>
                                                </Stack>
                                                <Divider />
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                    alignItems="center"
                                                >
                                                    <Typography variant="body2">
                                                        SIP End Date
                                                    </Typography>
                                                    <Typography
                                                        variant="overline"
                                                        textAlign="end"
                                                    >
                                                        {convertTimestamp(
                                                            item.sipEndDate
                                                        )}
                                                    </Typography>
                                                </Stack>
                                            </>
                                        )}
                                        {item.mandatename != null && (
                                            <>
                                                <Divider />
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                    alignItems="center"
                                                >
                                                    <Typography variant="body2">
                                                        Mandate Name
                                                    </Typography>
                                                    <Typography variant="overline">
                                                        {item.mandatename}
                                                    </Typography>
                                                </Stack>
                                            </>
                                        )}
                                        {item.mandateAccountno != null && (
                                            <>
                                                <Divider />
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                    alignItems="center"
                                                >
                                                    <Typography variant="body2">
                                                        Mandate Account
                                                    </Typography>
                                                    <Typography variant="overline">
                                                        {item.mandateAccountno}
                                                    </Typography>
                                                </Stack>
                                            </>
                                        )}
                                        {item.mandateType != null && (
                                            <>
                                                <Divider />
                                                <Stack
                                                    direction="row"
                                                    justifyContent="space-between"
                                                    alignItems="center"
                                                >
                                                    <Typography variant="body2">
                                                        Mandate Method
                                                    </Typography>
                                                    <Typography variant="overline">
                                                        {item.mandateType ===
                                                        'X'
                                                            ? 'Physical'
                                                            : 'Netbanking'}
                                                    </Typography>
                                                </Stack>
                                            </>
                                        )}
                                        {/* <Divider />
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography variant="body2">
                                                Agent ARN
                                            </Typography>
                                            <Typography variant="overline">
                                                ----------
                                            </Typography>
                                        </Stack> */}
                                    </Stack>
                                </Stack>
                            </Stack>
                        </Stack>
                    </Card>
                ))}
                <Card sx={{ p: 2, m: 2, borderRadius: 5 }}>
                    <Stack>
                        <Stack
                            direction="row"
                            alignItems="center"
                            justifyContent="space-between"
                        >
                            <Typography fontWeight="bold" variant="overline">
                                Current Purchase
                            </Typography>
                            <Typography variant="overline">
                                {formatCurrency(totalPurchase)}
                            </Typography>
                        </Stack>
                        <Stack
                            direction="row"
                            alignItems="center"
                            justifyContent="space-between"
                        >
                            <Typography fontWeight="bold" variant="overline">
                                Total Redemption
                            </Typography>
                            <Typography variant="overline">
                                {formatCurrency(totalRedeemtion)}
                            </Typography>
                        </Stack>
                    </Stack>
                </Card>
            </TransactionSuccessPageStyled>
            {/* <Button
                href={`/mutual-funds/holdings/${customerId}`}
                variant="text"
                color="info"
                sx={{ display: 'flex', justifyContent: 'end' }}
            >
                Holdings
            </Button> */}
        </Dialog>
    )
}

const StyledFnaContainer = styled(Box)(({ theme }) => ({}))
const TransactionSuccessPageStyled = styled(Box)(({ theme }) => ({
    [theme.breakpoints.up('md')]: {
        maxWidth: theme.spacing(60),
        margin: '0 auto',
        backgroundColor: theme.palette.common.black,
    },
    '.profile-box': {
        backgroundColor: 'black',
    },
    '.avatar-container': {
        height: '57px',
        width: '57px',
        overflow: 'hidden',
        backgroundColor: theme.palette.background.paper,
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
}))
