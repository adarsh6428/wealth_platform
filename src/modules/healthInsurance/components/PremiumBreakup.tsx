import { Close } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Container,
    Divider,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { SetStateAction } from 'react'
import { Header } from 'src/components'
import { IHealthApiSetObjectState } from 'src/utilities'
import { usePremiumBreakup } from '../hooks'

// export const PremiumBreakup = ({ data }: { data }) => {

export const PremiumBreakup = ({
    setShowPremiumBreakup,
    productName,
    getQuotationFormData,
}: {
    setShowPremiumBreakup: React.Dispatch<SetStateAction<boolean>>
    productName: string
    getQuotationFormData: () => IHealthApiSetObjectState
}) => {
    // const navigate = useNavigate()
    const formData = getQuotationFormData()

    const { isApiLoading, premiumTableData, handleQuatation, quotationId } =
        usePremiumBreakup({ formData })

    // TODO: Integrate APIs

    return (
        <Container sx={{ px: 0 }}>
            <Header
                disableBack
                options={{
                    text: {
                        title: 'Premium Break-up',
                        subtitle: productName,
                    },
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => setShowPremiumBreakup(false),
                    },
                }}
            />

            {isApiLoading ? (
                <Box textAlign="center">
                    <CircularProgress sx={{ color: 'common.white' }} />
                </Box>
            ) : (
                <PremiumBreakupStyle>
                    {/* product */}
                    <Typography variant="body1" className="breakup-title">
                        Quotation Id: {quotationId}
                    </Typography>

                    {premiumTableData.productData.length > 0 ? (
                        <>
                            <Typography
                                variant="body1"
                                className="breakup-title"
                            >
                                Product
                            </Typography>
                            <Stack className="breakup-price-detail">
                                <Typography variant="body2">
                                    {productName}
                                </Typography>
                                <Typography variant="h6">{`₹${(premiumTableData.productData.find((item) => item.Keyword === 'MODAL_PREM')?.Value ?? 0).toLocaleString('en-IN')}`}</Typography>
                            </Stack>
                        </>
                    ) : null}

                    {/* rider */}
                    {(premiumTableData?.riderData?.length ?? 0) > 0 ? (
                        <>
                            <Typography className="breakup-title">
                                Riders
                            </Typography>
                            {premiumTableData?.riderData?.map(
                                (rider, index) => (
                                    <>
                                        <Stack
                                            key={rider.Keyword}
                                            className="breakup-price-detail"
                                        >
                                            <Typography variant="body2">
                                                {rider.Name}
                                            </Typography>
                                            <Typography variant="h6">{`₹${(rider.Value ?? 0).toLocaleString('en-IN')}`}</Typography>
                                        </Stack>

                                        {index !==
                                        (premiumTableData?.riderData.length ??
                                            0) -
                                            1 ? (
                                            <Divider className="divider" />
                                        ) : null}
                                    </>
                                )
                            )}
                        </>
                    ) : null}

                    {/* addons */}
                    {(premiumTableData?.addonsData?.length ?? 0) > 0 ? (
                        <>
                            <Typography className="breakup-title">
                                Addons
                            </Typography>
                            {premiumTableData?.addonsData?.map(
                                (addOn, index) => (
                                    <>
                                        <Stack
                                            key={addOn.Keyword}
                                            className="breakup-price-detail"
                                        >
                                            <Typography variant="body2">
                                                {addOn.Name}
                                            </Typography>
                                            <Typography variant="h6">{`₹${(addOn.Value ?? 0).toLocaleString('en-IN')}`}</Typography>
                                        </Stack>

                                        {index !==
                                        (premiumTableData?.addonsData.length ??
                                            0) -
                                            1 ? (
                                            <Divider className="divider" />
                                        ) : null}
                                    </>
                                )
                            )}
                        </>
                    ) : null}

                    {/* Tax */}
                    {(premiumTableData?.taxData?.length ?? 0) > 0 ? (
                        <>
                            <Typography className="breakup-title">
                                Taxes
                            </Typography>
                            {premiumTableData?.taxData?.map((tax, index) => (
                                <>
                                    <Stack
                                        key={tax.Keyword}
                                        className="breakup-price-detail"
                                    >
                                        <Typography variant="body2">
                                            GST
                                        </Typography>
                                        <Typography variant="h6">{`₹${(tax.Value ?? 0).toLocaleString('en-IN')}`}</Typography>
                                    </Stack>

                                    {index !==
                                    (premiumTableData?.taxData.length ?? 0) -
                                        1 ? (
                                        <Divider className="divider" />
                                    ) : null}
                                </>
                            ))}
                        </>
                    ) : null}

                    <Stack className="footer-container">
                        <Stack
                            flexDirection="row"
                            alignItems="flex-start"
                            justifyContent="space-between"
                            gap={2}
                            width="100%"
                        >
                            <Typography
                                variant="body1"
                                sx={{ fontWeight: 700 }}
                            >
                                Total
                            </Typography>
                            <Box sx={{ textAlign: 'right' }}>
                                <Typography variant="body1">
                                    ₹ 4,560{' '}
                                </Typography>
                                <Typography variant="body2" fontSize="11px">
                                    Monthly
                                </Typography>
                            </Box>
                        </Stack>
                        <Button
                            variant="contained"
                            onClick={() => handleQuatation()}
                            sx={{ width: '100%' }}
                        >
                            Buy Now
                        </Button>
                    </Stack>
                </PremiumBreakupStyle>
            )}
        </Container>
    )
}

const PremiumBreakupStyle = styled(Card)(({ theme }) => ({
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    '.breakup-title': {
        fontWeight: '700',
        fontSize: theme.spacing(2.25),
        padding: '28px 0 12px 0',
    },
    '.breakup-price-detail': {
        display: 'flex',
        flexDirection: 'row',
        // alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
        padding: theme.spacing(0.5, 0),
    },
    '.divider': {
        background: theme.palette.divider,
        margin: theme.spacing(1.25, 0),
    },
    '.footer-container': {
        color: theme.palette.common.lightGreen,
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.palette.common.black,
        padding: theme.spacing(2),
        gap: theme.spacing(2),
        justifyContent: 'center',
        marginTop: 0,
        alignItems: 'flex-start',
        flexDirection: 'column',
        [theme.breakpoints.up('md')]: {
            backgroundColor: '',
            justifyContent: 'flex-end',
        },
    },
}))
