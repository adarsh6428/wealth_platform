import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import {
    Box,
    Card,
    Dialog,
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
import { OrderCard } from './OrderCard'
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
                <Stack my={1} mx={2} gap={2}>
                    {verifyOTPAPIResponse?.response?.map((item) => (
                        <OrderCard
                            key={item.cartid}
                            type="transaction"
                            data={item}
                        />
                    ))}
                </Stack>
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
