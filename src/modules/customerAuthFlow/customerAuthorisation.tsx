import LaunchIcon from '@mui/icons-material/Launch'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Divider,
    Stack,
    Tab,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { InputWrapper } from 'src/components'
import { useCountryContext } from 'src/providers'
import { convertTimestamp } from 'src/utilities/helpers/dateStdToReqFormat'
import { getIpAddress } from 'src/utilities/helpers/getIPAddress'
import { maskEmail, maskPhoneNumber } from 'src/utilities/helpers/maskingData'
import { getInitials } from 'src/utilities/helpers/nameInitials'
import { CustomerAuthHeader } from './customerAuthHeader'
import { TransactionSuccess } from './transactionSuccess'
import { useCustomerAuth } from './useCustomerAuth'

export const CustomerAuthorisation = () => {
    const { customerId, BSEStarClientCode } = useParams()
    const theme = useTheme()
    const [mobOtp, setMobOtp] = useState('')
    const [emailOtp, setEmailOtp] = useState('')
    const [otpType, setOtpType] = useState('')
    const [selectedCarts, setSelectedCarts] = useState<number[]>([])
    const [selectedTab, setSelectedTab] = useState<string>('0')
    const {
        sendOtpCustomerAuth,
        verifyOtpCustomerAuth,
        MFCartResponse,
        selectMFCartForAuth,
        unSelectMFCartForAuth,
        sendOTPAPIResponse,
        openTransactionDialog,
        verifyOTPAPIResponse,
        timeRemaining,
        isOtpSent,
        customerData,
    } = useCustomerAuth()
    const { formatCurrency } = useCountryContext()
    const updateOtpType = (value: string, type: string) => {
        if (type === 'Email') setEmailOtp(value)
        else setMobOtp(value)
        setOtpType(type)
    }
    const sendOTPButtonHandler = async () => {
        setEmailOtp('')
        setMobOtp('')
        const fetchIpAddress = async () => {
            const result = await getIpAddress()
            return result
        }

        const ip = await fetchIpAddress()
        const value = {
            customerId: customerId ?? '',
            cartIds: selectedCarts ?? '',
            emailId: MFCartResponse?.[parseInt(selectedTab, 10)].emailId ?? '',
            phoneNo: MFCartResponse?.[parseInt(selectedTab, 10)].mobile ?? '',
            ipAddress: ip ?? '',
        }
        sendOtpCustomerAuth(value)
    }

    const verifyOTPButtonHandler = () => {
        const value = {
            type: otpType,
            otp: otpType === 'Email' ? emailOtp : mobOtp,
            otpRefId:
                (otpType === 'Email'
                    ? sendOTPAPIResponse?.emailOtpRefId
                    : sendOTPAPIResponse?.mobileOtpRefId) ?? 0,
            cartIds: selectedCarts ?? '',
            bseStarClientCode: BSEStarClientCode ?? '',
            emailId: MFCartResponse?.[parseInt(selectedTab, 10)].emailId ?? '',
            phoneNo: MFCartResponse?.[parseInt(selectedTab, 10)].mobile ?? '',
        }
        verifyOtpCustomerAuth(value)
    }

    const checkboxHandler = (cartId: number) => {
        const selectedArray = selectedCarts
        if (!selectedArray.includes(cartId)) {
            setSelectedCarts((prev) => [cartId, ...prev])
            selectMFCartForAuth(cartId)
        } else {
            setSelectedCarts((prev) => prev.filter((el) => el !== cartId))
            unSelectMFCartForAuth({
                cartId: cartId.toString(),
                user: 'customer',
            })
        }
    }
    const { totalPurchase, totalRedeemtion } = useMemo(() => {
        const calculateTotal = (type: string) =>
            MFCartResponse &&
            MFCartResponse[parseInt(selectedTab, 10)]?.cartList?.reduce(
                (total, item) => {
                    if (item.orderType === type) {
                        return total + item.amount
                    }
                    return total
                },
                0
            )
        const totalPurchase = calculateTotal('Purchase') ?? 0
        const totalRedeemtion = calculateTotal('Redemption') ?? 0

        return { totalPurchase, totalRedeemtion }
    }, [MFCartResponse, selectedTab])

    return (
        <CustomerAuthStyled>
            <CustomerAuthHeader />
            <TransactionSuccess
                open={openTransactionDialog}
                verifyOTPAPIResponse={verifyOTPAPIResponse}
                customerData={customerData}
            />
            <Stack sx={{ px: 2 }}>
                <Card className="profile-box" sx={{ p: 2, my: 2 }}>
                    <Stack direction="row">
                        <Box component="div" className="avatar-container">
                            <Box>
                                {!!customerData?.fullName &&
                                    getInitials(customerData.fullName)}
                            </Box>
                        </Box>
                        <Stack sx={{ ml: 2, justifyContent: 'center' }}>
                            <Typography fontWeight="bold" variant="h6">
                                {!!customerData?.fullName &&
                                    customerData.fullName}
                            </Typography>
                            <Typography variant="caption">
                                {!!MFCartResponse &&
                                    !!MFCartResponse[parseInt(selectedTab, 10)]
                                        ?.emailId &&
                                    maskEmail(
                                        MFCartResponse[
                                            parseInt(selectedTab, 10)
                                        ].emailId
                                    )}
                            </Typography>
                        </Stack>
                    </Stack>
                </Card>

                <Stack height="100%">
                    <TabContext value={selectedTab}>
                        <Stack
                            borderBottom="2px solid"
                            bgcolor={theme.palette.background.paper}
                        >
                            <TabList
                                textColor="secondary"
                                indicatorColor="secondary"
                                onChange={(_, newValue) => {
                                    setSelectedCarts([])
                                    setSelectedTab(newValue)
                                }}
                                sx={{
                                    '.MuiTabs-flexContainer': {
                                        justifyContent: 'space-between  ',
                                    },
                                    // ' .MuiTab-root': {
                                    //     color: theme.palette.common.white,
                                    //     textTransform: 'inherit',
                                    //     flex: 1,
                                    //     fontSize: 16,
                                    //     padding: 0,
                                    //     fontWeight: 400,
                                    // },
                                }}
                                variant="fullWidth"
                            >
                                {MFCartResponse?.map((group, index) => (
                                    <Tab
                                        value={index.toString()}
                                        label={`Group${index + 1} `}
                                        key={group.mobile}
                                    />
                                ))}
                            </TabList>
                        </Stack>
                        {MFCartResponse?.map((group, index) => (
                            <TabPanel
                                sx={{ height: '100%', p: 0 }}
                                value={index.toString()}
                                key={group.mobile}
                            >
                                {group?.cartList?.map((item) => (
                                    <Card
                                        key={item.cartid}
                                        sx={{
                                            p: 2,
                                            my: 2,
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
                                                <Checkbox
                                                    sx={{ p: 0 }}
                                                    checked={selectedCarts.includes(
                                                        item.cartid
                                                    )}
                                                    onClick={() =>
                                                        checkboxHandler(
                                                            item.cartid
                                                        )
                                                    }
                                                />
                                                <Stack flex={1}>
                                                    <Stack
                                                        direction="row"
                                                        justifyContent="space-between"
                                                        gap={1}
                                                    >
                                                        <Stack>
                                                            <Typography
                                                                variant="caption"
                                                                fontWeight="bold"
                                                            >
                                                                Mutual Fund -{' '}
                                                                {item.type}
                                                            </Typography>
                                                            <Typography variant="h6">
                                                                {item.fundname}
                                                            </Typography>
                                                        </Stack>
                                                        <Stack>
                                                            <Typography
                                                                variant="caption"
                                                                textAlign="right"
                                                            >
                                                                {item.orderType}
                                                            </Typography>
                                                            <Typography
                                                                variant="overline"
                                                                textAlign="right"
                                                            >
                                                                {formatCurrency(
                                                                    item.amount
                                                                )}
                                                            </Typography>
                                                        </Stack>
                                                    </Stack>
                                                    <Stack gap={1}>
                                                        <Stack
                                                            direction="row"
                                                            justifyContent="space-between"
                                                            alignItems="center"
                                                        >
                                                            <Typography variant="body2">
                                                                Folio
                                                            </Typography>
                                                            <Typography variant="overline">
                                                                {
                                                                    item.folionumber
                                                                }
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
                                                                        SIP
                                                                        Start
                                                                        Date
                                                                    </Typography>
                                                                    <Typography variant="overline">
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
                                                                        SIP End
                                                                        Date
                                                                    </Typography>
                                                                    <Typography variant="overline">
                                                                        {convertTimestamp(
                                                                            item.sipEndDate
                                                                        )}
                                                                    </Typography>
                                                                </Stack>
                                                            </>
                                                        )}
                                                        {item.mandatename !=
                                                            null && (
                                                            <>
                                                                <Divider />
                                                                <Stack
                                                                    direction="row"
                                                                    justifyContent="space-between"
                                                                    alignItems="center"
                                                                >
                                                                    <Typography variant="body2">
                                                                        Mandate
                                                                        Name
                                                                    </Typography>
                                                                    <Typography variant="overline">
                                                                        {
                                                                            item.mandatename
                                                                        }
                                                                    </Typography>
                                                                </Stack>
                                                            </>
                                                        )}
                                                        {item.mandateAccountno !=
                                                            null && (
                                                            <>
                                                                <Divider />
                                                                <Stack
                                                                    direction="row"
                                                                    justifyContent="space-between"
                                                                    alignItems="center"
                                                                >
                                                                    <Typography variant="body2">
                                                                        Mandate
                                                                        Account
                                                                    </Typography>
                                                                    <Typography variant="overline">
                                                                        {
                                                                            item.mandateAccountno
                                                                        }
                                                                    </Typography>
                                                                </Stack>
                                                            </>
                                                        )}
                                                        {item.mandateType !=
                                                            null && (
                                                            <>
                                                                <Divider />
                                                                <Stack
                                                                    direction="row"
                                                                    justifyContent="space-between"
                                                                    alignItems="center"
                                                                >
                                                                    <Typography variant="body2">
                                                                        Mandate
                                                                        Method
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
                            </TabPanel>
                        ))}
                    </TabContext>
                </Stack>

                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ my: 1 }}
                >
                    <Stack>
                        <Typography variant="overline">
                            Check NAV Disclaimer
                        </Typography>
                    </Stack>
                    <Box
                        component="div"
                        height="24px"
                        // onClick={() => showTransactionSuccessPage()}
                    >
                        <LaunchIcon />
                    </Box>
                </Stack>
                <Card sx={{ p: 2, mb: 2, borderRadius: 4 }}>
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

                {sendOTPAPIResponse ? (
                    <Card
                        sx={{
                            p: 2,
                            my: 2,
                            minHeight: '200px',
                            borderRadius: 4,
                        }}
                    >
                        <Typography fontWeight="bold" variant="h6">
                            Email&apos;s OTP
                        </Typography>
                        <Typography variant="body2">
                            {!!MFCartResponse?.[parseInt(selectedTab, 10)]
                                ?.emailId &&
                                maskEmail(
                                    MFCartResponse?.[parseInt(selectedTab, 10)]
                                        .emailId
                                )}
                        </Typography>
                        <InputWrapper error={false} label="OTP" sx={{ mt: 3 }}>
                            <MuiOtpInput
                                TextFieldsProps={{
                                    type: 'number',
                                    error: !!false,
                                }}
                                length={6}
                                value={emailOtp}
                                onChange={(val) => updateOtpType(val, 'Email')}
                                gap={1}
                            />
                            {/* {true ? (
                                <FormHelperText error={true}>
                                    Wrong something
                                </FormHelperText>
                            ) : null} */}
                        </InputWrapper>

                        {isOtpSent && !!timeRemaining && (
                            <Typography
                                variant="body2"
                                align="center"
                                sx={{ mt: 1 }}
                            >
                                Resend available in {timeRemaining} seconds
                            </Typography>
                        )}

                        {isOtpSent && timeRemaining === 0 && (
                            <Button
                                variant="text"
                                color="info"
                                type="submit"
                                onClick={sendOTPButtonHandler}
                            >
                                Resend Otp
                            </Button>
                        )}

                        <Button
                            type="submit"
                            className="button"
                            variant="contained"
                            fullWidth
                            onClick={() => verifyOTPButtonHandler()}
                            sx={{ flex: { xs: 1, md: 'none' }, mt: 3 }}
                        >
                            Submit Otp
                        </Button>

                        <Divider sx={{ my: 2 }}>OR</Divider>

                        <Typography fontWeight="bold" variant="h6">
                            Phone&apos;s OTP
                        </Typography>

                        <Typography variant="body2">
                            {!!MFCartResponse?.[parseInt(selectedTab, 10)]
                                ?.mobile &&
                                maskPhoneNumber(
                                    MFCartResponse?.[parseInt(selectedTab, 10)]
                                        .mobile
                                )}
                        </Typography>
                        <InputWrapper error={false} label="OTP" sx={{ mt: 3 }}>
                            <MuiOtpInput
                                TextFieldsProps={{
                                    type: 'number',
                                    error: !!false,
                                }}
                                length={6}
                                value={mobOtp}
                                onChange={(val) => updateOtpType(val, 'Mobile')}
                                gap={1}
                            />
                            {/* {true ? (
                                <FormHelperText error={true}>
                                    Wrong something
                                </FormHelperText>
                            ) : null} */}
                        </InputWrapper>
                        {isOtpSent && !!timeRemaining && (
                            <Typography
                                variant="body2"
                                align="center"
                                sx={{ mt: 1 }}
                            >
                                Resend available in {timeRemaining} seconds
                            </Typography>
                        )}

                        {isOtpSent && timeRemaining === 0 && (
                            <Button
                                variant="text"
                                color="info"
                                type="submit"
                                onClick={sendOTPButtonHandler}
                            >
                                Resend Otp
                            </Button>
                        )}
                        <Button
                            type="submit"
                            className="button"
                            variant="contained"
                            fullWidth
                            onClick={() => verifyOTPButtonHandler()}
                            sx={{ flex: { xs: 1, md: 'none' }, mt: 3 }}
                        >
                            Submit Otp
                        </Button>
                    </Card>
                ) : (
                    <Card
                        sx={{
                            p: 2,
                            my: 2,
                            minHeight: '160px',
                            borderRadius: 4,
                        }}
                    >
                        <Typography
                            fontWeight="bold"
                            variant="h5"
                            sx={{ mb: 2 }}
                        >
                            OTP required for purchase
                        </Typography>
                        <Typography variant="body2">
                            OTP to be sent on{' '}
                            {!!MFCartResponse?.[parseInt(selectedTab, 10)]
                                ?.emailId &&
                                maskEmail(
                                    MFCartResponse?.[parseInt(selectedTab, 10)]
                                        ?.emailId
                                )}
                        </Typography>
                        <Button
                            type="submit"
                            className="button"
                            variant="contained"
                            fullWidth
                            onClick={() => sendOTPButtonHandler()}
                            sx={{ flex: { xs: 1, md: 'none' }, mt: 3 }}
                            disabled={selectedCarts.length === 0}
                        >
                            Send Otp
                        </Button>
                    </Card>
                )}
            </Stack>
        </CustomerAuthStyled>
    )
}

const CustomerAuthStyled = styled(Box)(({ theme }) => ({
    [theme.breakpoints.up('md')]: {
        maxWidth: theme.spacing(60),
        margin: 'auto',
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
