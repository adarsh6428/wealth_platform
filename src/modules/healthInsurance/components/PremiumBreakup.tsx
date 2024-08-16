import { Close } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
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
    styled,
} from '@mui/material'
import { Fragment, SetStateAction, useState } from 'react'
import { Header } from 'src/components'
import { IFinalPremium, Nullable } from 'src/utilities'
import { usePremiumBreakup } from '../hooks'

interface IPremiumBreakup {
    productName: string
    totalValue: number
    quotationId: string
    premiumTableData: {
        productData: IFinalPremium[]
        taxData: IFinalPremium[]
        riderData: IFinalPremium[]
        addonsData: IFinalPremium[]
        optionalPackage: IFinalPremium[]
    }
    setShowPremiumBreakup: React.Dispatch<SetStateAction<boolean>>
    productID: string
    currentSelectPlanTermMode: Nullable<string>
}

export const PremiumBreakup = ({
    productName,
    quotationId,
    totalValue,
    premiumTableData,
    setShowPremiumBreakup,
    productID,
    currentSelectPlanTermMode,
}: IPremiumBreakup) => {
    const [paymentOptionsOpen, setPaymentOptionsOpen] = useState(false)

    const { isQuotaionRedirectLoading, handleRedirection } = usePremiumBreakup({
        quotationId,
        productID,
    })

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

            <PremiumBreakupStyle>
                {/* product */}
                <Typography variant="body1" className="breakup-title">
                    Quotation Id: {quotationId}
                </Typography>

                {premiumTableData.productData.length > 0 ? (
                    <>
                        <Typography variant="body1" className="breakup-title">
                            Product
                        </Typography>
                        <Stack className="breakup-price-detail">
                            <Typography variant="body2">
                                {productName}
                            </Typography>
                            <Typography variant="h6">{`₹${(premiumTableData.productData.find((item) => item.Key === 'MODAL_PREM')?.Value ?? 0).toLocaleString('en-IN')}`}</Typography>
                        </Stack>
                    </>
                ) : null}

                {/* rider */}
                {(premiumTableData?.riderData?.length ?? 0) > 0 ? (
                    <>
                        <Typography className="breakup-title">
                            Riders
                        </Typography>
                        {premiumTableData?.riderData?.map((rider, index) => (
                            <Fragment key={rider.Key}>
                                <Stack
                                    key={rider.Key}
                                    className="breakup-price-detail"
                                >
                                    <Typography variant="body2">
                                        {rider.Name}
                                    </Typography>
                                    <Typography variant="h6">{`₹${(rider.Value ?? 0).toLocaleString('en-IN')}`}</Typography>
                                </Stack>

                                {index !==
                                (premiumTableData?.riderData.length ?? 0) -
                                    1 ? (
                                    <Divider className="divider" />
                                ) : null}
                            </Fragment>
                        ))}
                    </>
                ) : null}

                {/* addons */}
                {(premiumTableData?.addonsData?.length ?? 0) > 0 ? (
                    <>
                        <Typography className="breakup-title">
                            Addons
                        </Typography>
                        {premiumTableData?.addonsData?.map((addOn, index) => (
                            <Fragment key={addOn.Key}>
                                <Stack
                                    key={addOn.Key}
                                    className="breakup-price-detail"
                                >
                                    <Typography variant="body2">
                                        {addOn.Name}
                                    </Typography>
                                    <Typography variant="h6">{`₹${(addOn.Value ?? 0).toLocaleString('en-IN')}`}</Typography>
                                </Stack>

                                {index !==
                                (premiumTableData?.addonsData.length ?? 0) -
                                    1 ? (
                                    <Divider className="divider" />
                                ) : null}
                            </Fragment>
                        ))}
                    </>
                ) : null}

                {/* Optional Package */}
                {(premiumTableData?.optionalPackage?.length ?? 0) > 0 ? (
                    <>
                        <Typography className="breakup-title">
                            Optional Package
                        </Typography>
                        {premiumTableData?.optionalPackage?.map(
                            (opPackage, index) => (
                                <Fragment key={opPackage.Key}>
                                    <Stack
                                        key={opPackage.Key}
                                        className="breakup-price-detail"
                                    >
                                        <Typography variant="body2">
                                            {opPackage.Name}
                                        </Typography>
                                        <Typography variant="h6">{`₹${(opPackage.Value ?? 0).toLocaleString('en-IN')}`}</Typography>
                                    </Stack>
                                    {index !==
                                    (premiumTableData?.optionalPackage.length ??
                                        0) -
                                        1 ? (
                                        <Divider className="divider" />
                                    ) : null}
                                </Fragment>
                            )
                        )}
                    </>
                ) : null}

                {/* Tax */}
                {(premiumTableData?.taxData?.length ?? 0) > 0 ? (
                    <>
                        <Typography className="breakup-title">Taxes</Typography>
                        {premiumTableData?.taxData?.map((tax, index) => (
                            <Fragment key={tax.Key}>
                                <Stack
                                    key={tax.Key}
                                    className="breakup-price-detail"
                                >
                                    <Typography variant="body2">GST</Typography>
                                    <Typography variant="h6">{`₹${(tax.Value ?? 0).toLocaleString('en-IN')}`}</Typography>
                                </Stack>

                                {index !==
                                (premiumTableData?.taxData.length ?? 0) - 1 ? (
                                    <Divider className="divider" />
                                ) : null}
                            </Fragment>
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
                        <Typography variant="body1" sx={{ fontWeight: 700 }}>
                            Total
                        </Typography>
                        <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="body1">
                                {`₹${totalValue?.toLocaleString('en-IN')}`}
                            </Typography>
                            <Typography variant="body2" fontSize="11px">
                                {currentSelectPlanTermMode}
                            </Typography>
                        </Box>
                    </Stack>
                    <LoadingButton
                        loading={isQuotaionRedirectLoading}
                        variant="contained"
                        onClick={() => setPaymentOptionsOpen(true)}
                        sx={{ width: '100%' }}
                        disabled={!quotationId}
                    >
                        Buy Now
                    </LoadingButton>
                </Stack>

                <PayOptionsDialog
                    paymentOptionsOpen={paymentOptionsOpen}
                    setPaymentOptionsOpen={setPaymentOptionsOpen}
                    handleRedirection={handleRedirection}
                />
            </PremiumBreakupStyle>
        </Container>
    )
}

const PayOptionsDialog = ({
    paymentOptionsOpen,
    setPaymentOptionsOpen,
    handleRedirection,
}: {
    paymentOptionsOpen: boolean
    setPaymentOptionsOpen: React.Dispatch<SetStateAction<boolean>>
    handleRedirection: (arg: 'paynow' | 'paylater') => void
}) => (
    <Dialog
        open={paymentOptionsOpen}
        onClose={() => setPaymentOptionsOpen(false)}
        PaperProps={{
            sx: {
                position: 'absolute',
                bottom: 0,
                borderRadius: 4,
                p: 2,
                width: 'calc(100% - 32px)',
                my: 2,
            },
        }}
    >
        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
        >
            <Typography variant="h4">Pay Options</Typography>
            <IconButton onClick={() => setPaymentOptionsOpen(false)}>
                <Close />
            </IconButton>
        </Stack>
        <Stack gap={2}>
            <Button
                variant="contained"
                onClick={() => handleRedirection('paynow')}
            >
                Pay Now - Send Link to Client
            </Button>
            <Button
                variant="outlined"
                onClick={() => handleRedirection('paylater')}
            >
                Pay Later
            </Button>
        </Stack>
    </Dialog>
)

const PremiumBreakupStyle = styled(Card)(({ theme }) => ({
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    marginBottom: theme.spacing(18),
    '.breakup-title': {
        fontWeight: '700',
        fontSize: theme.spacing(2.25),
        padding: '28px 0 12px 0',
    },
    '.breakup-price-detail': {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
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
