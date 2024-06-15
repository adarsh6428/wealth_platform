import {
    Box,
    Button,
    CircularProgress,
    Container,
    Dialog,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { FormProvider } from 'react-hook-form'
import { useViewPort } from 'src/hooks'
import { CustomInputs, PlanDetailsHeader, Riders } from '.'
import { useCustomiseHealth } from '../../hooks'
import { HealthHeader } from '../Common'
import { PremiumBreakup } from '../PremiumBreakup'

export const CustomiseHealthPlan = () => {
    // const navigate = useNavigate()
    // const { customerId } = useParams()
    const { isDesktop } = useViewPort()
    // const [searchParams] = useSearchParams()
    // const productId = searchParams.get('productID') ?? ''
    // const suggestionCode = searchParams.get('suggestionCode') ?? ''
    // const prVariant = searchParams.get('prVariant') ?? ''
    // const sumAssured = searchParams.get('sumAssured') ?? ''
    // const serializeData = encodeURIComponent(
    //     searchParams.get('serializeData') ?? ''
    // )
    // const insuranceType = searchParams.get('insuranceType') ?? ''
    // const { selectedProductData } = useHealthContext()

    const {
        filteredInputFields,
        customInputsForm,
        isInputsApiLoading,
        // addOnsData,
        mainProduct,
        ridersInputs,
        uniqueRiderCover,
        // filterAddOnsFields,
        modalValuesPrPt,
        // getQuotationFormData,
        handleCustomiseSubmit,
        showPremiumBreakup,
        setShowPremiumBreakup,
        getQuotationFormData,
    } = useCustomiseHealth()

    // TODO integrate the Addons & Optional Packages fields

    return (
        <HealthCashlessHospitalStyle>
            <HealthHeader customTitle="Customise Plan" />
            <Container
                sx={{
                    marginBottom: isDesktop ? 0 : 10,
                }}
            >
                {isInputsApiLoading ? (
                    <Box textAlign="center">
                        <CircularProgress sx={{ color: 'common.white' }} />
                    </Box>
                ) : (
                    <FormProvider {...customInputsForm}>
                        <Box>
                            <Stack className="page-title-block">
                                <Box
                                    component="img"
                                    src={`/assets/HealthLogos/${mainProduct?.companyName}.png`}
                                    sx={{
                                        borderRadius: 2,
                                        width: '100px',
                                        height: '50px',
                                        padding: '4px',
                                        objectFit: 'contain',
                                        backgroundColor: 'common.white',
                                    }}
                                />

                                <Typography variant="h6" flex={1}>
                                    {(mainProduct?.suggestionName.length ?? 0) >
                                    0
                                        ? `${mainProduct?.productName} - ${mainProduct?.suggestionName}`
                                        : mainProduct?.productName}
                                </Typography>
                            </Stack>
                            <PlanDetailsHeader
                                modalValuesPrPt={modalValuesPrPt}
                            />
                            {(filteredInputFields?.length ?? 0) > 0 ? (
                                <CustomInputs
                                    filteredInputFields={filteredInputFields}
                                />
                            ) : null}
                            {(uniqueRiderCover?.length ?? 0) > 0 ? (
                                <Riders
                                    uniqueRiderCover={uniqueRiderCover}
                                    ridersInputs={ridersInputs}
                                />
                            ) : null}

                            {/* // TODO: Addons selection */}
                            {/* {(filterAddOnsFields?.length ?? 0) > 0 ? (
                                <Addons
                                    filterAddOnsFields={filterAddOnsFields}
                                />
                            ) : null} */}
                            {/* // TODO: Optional Package */}
                            {/* Integrate the Optional Package */}
                        </Box>

                        <Stack className="footer-container">
                            {/* <IconButton
                                onClick={() => {
                                    setShowPremiumBreakup(true)
                                    const params = `productID=${productId}&suggestionCode=${suggestionCode}&prVariant=${prVariant}&sumAssured=${sumAssured}&insuranceType=${insuranceType}&serializeData=${serializeData}`
                                    navigate(
                                        `/${customerId}/health-insurance/premium-breakup?${params}`
                                    )
                                }}
                                sx={{
                                    padding: 0,
                                }}
                            >
                                <InfoOutlined />
                            </IconButton> */}
                            {/* <Box sx={{ flex: 1 }}>
                                <Stack className="footer-text">
                                    <Typography variant="body2">
                                        ₹13,403 / M
                                    </Typography>
                                    <Typography variant="body2" fontSize="11px">
                                        (inc.taxes)
                                    </Typography>
                                </Stack>
                                <Typography variant="body2" fontSize="11px">
                                    Payable Premium
                                </Typography>
                            </Box> */}
                            <Button
                                variant="contained"
                                color="info"
                                onClick={
                                    () => handleCustomiseSubmit()
                                    // customInputsForm.handleSubmit((values) => {
                                    //     const convertedArray: {
                                    //         key: string
                                    //         value: string
                                    //     }[] = Object.keys(values).map(
                                    //         (key: string) => ({
                                    //             key,
                                    //             value:
                                    //                 values[
                                    //                     key as keyof typeof values
                                    //                 ] ?? '',
                                    //         })
                                    //     )
                                    //     console.log(convertedArray)
                                    // })()
                                }
                            >
                                Generate Quote
                            </Button>
                        </Stack>
                    </FormProvider>
                )}
            </Container>

            <Dialog
                open={showPremiumBreakup}
                onClose={() => {
                    setShowPremiumBreakup(false)
                }}
                fullScreen
            >
                <PremiumBreakup
                    setShowPremiumBreakup={setShowPremiumBreakup}
                    productName={`${mainProduct?.productName ?? ''} - ${mainProduct?.suggestionName ?? ''}`}
                    getQuotationFormData={getQuotationFormData}
                />
            </Dialog>
        </HealthCashlessHospitalStyle>
    )
}

const HealthCashlessHospitalStyle = styled(Stack)(({ theme }) => ({
    '.customise-plan-card': {
        borderRadius: theme.spacing(2.25),
        padding: theme.spacing(2),
        marginTop: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
    },
    '.customise-plan-card-title': {
        fontSize: theme.spacing(3),
        fontWeight: '700',
        lineHeight: '34px',
    },
    '.price-text': {
        fontSize: '11px',
        fontWeight: '700',
        lineHeight: '16px',
        padding: theme.spacing(0.5),
        background: theme.palette.common.greenWarm,
        borderRadius: theme.spacing(0.5),
    },
    '.footer-container': {
        gap: theme.spacing(1),
        position: 'fixed',
        bottom: theme.spacing(0),
        left: theme.spacing(0),
        right: theme.spacing(0),
        backgroundColor: theme.palette.common.black,
        padding: theme.spacing(2),
        justifyContent: 'center',
        marginTop: theme.spacing(0),
        alignItems: 'center',
        flexDirection: 'row',
        [theme.breakpoints.up('md')]: {
            position: 'relative',
            backgroundColor: 'none',
            justifyContent: 'flex-end',
        },
        '& .footer-text': {
            gap: theme.spacing(1),
            flexDirection: 'row',
            alignItems: 'flex-end',
        },
    },
    '.page-title-block': {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        gap: theme.spacing(2),
        marginTop: theme.spacing(2),
        '& .img-filler': {
            width: 100,
            height: 50,
            background: theme.palette.common.black,
            borderRadius: theme.spacing(1),
        },
    },
    '.card-checkbox-grid': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
}))
