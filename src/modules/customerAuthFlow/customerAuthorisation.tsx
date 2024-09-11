import LaunchIcon from '@mui/icons-material/Launch'
import { LoadingButton, TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Card,
    Stack,
    Tab,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ButtonContainer } from 'src/components'
import { useCountryContext } from 'src/providers'
import { IPurchaseOrderPayload } from 'src/utilities'
import { getIpAddress } from 'src/utilities/helpers/getIPAddress'
import { maskEmail } from 'src/utilities/helpers/maskingData'
import { getInitials } from 'src/utilities/helpers/nameInitials'
import { OrderCard } from './OrderCard'
import { CustomerAuthHeader } from './customerAuthHeader'
import { TransactionSuccess } from './transactionSuccess'
import { useCustomerAuth } from './useCustomerAuth'

export const CustomerAuthorisation = () => {
    const { customerId, BSEStarClientCode } = useParams()
    const theme = useTheme()
    const [mobOtp, setMobOtp] = useState('')
    const [emailOtp, setEmailOtp] = useState('')
    const [otpType, setOtpType] = useState('')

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
        purchaseOrder,
        selectedTab,
        setSelectedTab,
        selectedCarts,
        setSelectedCarts,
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

    interface FormValues {
        reasonCode: string
        otherReason?: string
        cartid?: number
    }

    const [dataFromChild, setDataFromChild] = useState<FormValues[]>([])
    const formData = (cartId: number, currentId: number, data: FormValues) => {
        setDataFromChild((prevData) => {
            const updatedData = prevData.filter(
                (item) => item.cartid !== cartId
            )
            return [...updatedData, data]
        })
    }

    const handlePurchaseOrder = () => {
        const ceaseBseCodes = dataFromChild

        const payload: IPurchaseOrderPayload = {
            cartIds: selectedCarts,
            emailId: MFCartResponse?.[parseInt(selectedTab, 10)]?.emailId,
            phoneNo: MFCartResponse?.[parseInt(selectedTab, 10)]?.mobile,
            bseStarClientCode: BSEStarClientCode ?? '',
            ...(ceaseBseCodes.length && { ceaseBseCodes }),
        }

        purchaseOrder.mutate(payload)
    }

    return (
        <CustomerAuthStyled>
            <CustomerAuthHeader />
            <TransactionSuccess
                open={openTransactionDialog}
                verifyOTPAPIResponse={verifyOTPAPIResponse}
                customerName={
                    MFCartResponse?.[parseInt(selectedTab, 10)]?.customerName
                }
                emailId={MFCartResponse?.[parseInt(selectedTab, 10)]?.emailId}
            />
            <Stack sx={{ px: 2, flex: 1 }}>
                <Card className="profile-box" sx={{ p: 2, my: 2 }}>
                    <Stack direction="row">
                        <Box component="div" className="avatar-container">
                            <Box>
                                {!!MFCartResponse?.[parseInt(selectedTab, 10)]
                                    ?.customerName &&
                                    getInitials(
                                        MFCartResponse?.[
                                            parseInt(selectedTab, 10)
                                        ]?.customerName
                                    )}
                            </Box>
                        </Box>
                        <Stack sx={{ ml: 2, justifyContent: 'center' }}>
                            <Typography fontWeight="bold" variant="h6">
                                {!!MFCartResponse?.[0]?.customerName &&
                                    MFCartResponse?.[0]?.customerName}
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
                                <Stack my={2} gap={2}>
                                    {group?.cartList?.map((item) => (
                                        <OrderCard
                                            key={item.cartid}
                                            type="auth"
                                            data={item}
                                            checked={selectedCarts.includes(
                                                item.cartid
                                            )}
                                            checkboxHandler={() =>
                                                checkboxHandler(item.cartid)
                                            }
                                            formData={(data) =>
                                                formData(
                                                    item.cartid,
                                                    data.cartid,
                                                    data
                                                )
                                            }
                                        />
                                    ))}
                                </Stack>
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

                {/* {sendOTPAPIResponse ? (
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
                )} */}
            </Stack>
            <ButtonContainer>
                <LoadingButton
                    variant="contained"
                    fullWidth
                    loading={purchaseOrder.isLoading}
                    onClick={handlePurchaseOrder}
                    // onClick={() => purchaseOrder.mutate()}
                    disabled={selectedCarts.length === 0}
                >
                    Confirm
                </LoadingButton>
            </ButtonContainer>
        </CustomerAuthStyled>
    )
}

const CustomerAuthStyled = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100dvh',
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
