import { LoadingButton } from '@mui/lab'
import {
    Box,
    CircularProgress,
    Container,
    Dialog,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { FormProvider } from 'react-hook-form'
import { useViewPort } from 'src/hooks'
import {
    Addons,
    CustomInputs,
    OptionalPackage,
    PlanDetailsHeader,
    Riders,
} from '.'
import { useCustomiseHealth } from '../../hooks'
import { HealthHeader } from '../Common'
import { PremiumBreakup } from '../PremiumBreakup'

export const CustomiseHealthPlan = () => {
    const { isDesktop } = useViewPort()

    const {
        productID,
        totalValue,
        quotationId,
        mainProduct,
        customErrors,
        ridersInputs,
        defaultValues,
        isQuoteGenerated,
        modalValuesPrPt,
        uniqueRiderCover,
        premiumTableData,
        customInputsForm,
        filterAddOnsFields,
        showPremiumBreakup,
        isInputsApiLoading,
        filteredInputFields,
        handleCustomiseSubmit,
        setShowPremiumBreakup,
        genrateQuotationLoading,
        filterChildAddOnsFields,
        InputKeywordDefaultValues,
        currentSelectPlanTermMode,
        optionalPackageDefaultValue,
        currentSelectedOptionsKeywordId,
        setCurrentSelectedOptionsKeywordId,
    } = useCustomiseHealth()

    return (
        <HealthCashlessHospitalStyle>
            <HealthHeader customTitle="Customise Plan" />
            <Container
                sx={{
                    marginBottom: isDesktop ? 0 : 14,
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
                                {mainProduct?.companyId && (
                                    <Box
                                        component="img"
                                        src={`/assets/company-logos/${mainProduct?.companyId}.png`}
                                        alt={mainProduct?.productName}
                                        sx={{
                                            borderRadius: 2,
                                            width: '100px',
                                            height: '50px',
                                            padding: '4px',
                                            objectFit: 'contain',
                                            backgroundColor: 'common.white',
                                        }}
                                    />
                                )}

                                <Typography variant="h6" flex={1}>
                                    {(mainProduct?.suggestionName?.length ??
                                        0) > 0
                                        ? `${mainProduct?.productName} - ${mainProduct?.suggestionName}`
                                        : mainProduct?.productName ?? ''}
                                </Typography>
                            </Stack>
                            <PlanDetailsHeader
                                modalValuesPrPt={modalValuesPrPt}
                            />

                            {(filteredInputFields?.length ?? 0) > 0 ? (
                                <CustomInputs
                                    filteredInputFields={filteredInputFields}
                                    currentSelectedOptionsKeywordId={
                                        currentSelectedOptionsKeywordId
                                    }
                                    setCurrentSelectedOptionsKeywordId={
                                        setCurrentSelectedOptionsKeywordId
                                    }
                                    InputKeywordDefaultValues={
                                        InputKeywordDefaultValues
                                    }
                                />
                            ) : null}

                            {(uniqueRiderCover?.length ?? 0) > 0 &&
                            (mainProduct?.riders?.length ?? 0) > 0 ? (
                                <Riders
                                    uniqueRiderCover={uniqueRiderCover}
                                    ridersInputs={ridersInputs}
                                    ridersData={mainProduct?.riders ?? null}
                                    currentSelectedOptionsKeywordId={
                                        currentSelectedOptionsKeywordId
                                    }
                                    setCurrentSelectedOptionsKeywordId={
                                        setCurrentSelectedOptionsKeywordId
                                    }
                                    InputKeywordDefaultValues={
                                        InputKeywordDefaultValues
                                    }
                                    defaultValues={defaultValues ?? null}
                                />
                            ) : null}

                            {(filterAddOnsFields?.length ?? 0) > 0 &&
                            (mainProduct?.addOns?.length ?? 0) > 0 ? (
                                <Addons
                                    filterAddonsFields={
                                        filterAddOnsFields ?? null
                                    }
                                    addOnsData={mainProduct?.addOns ?? null}
                                    filterChildAddOnsFields={
                                        filterChildAddOnsFields ?? null
                                    }
                                    currentSelectedOptionsKeywordId={
                                        currentSelectedOptionsKeywordId
                                    }
                                    setCurrentSelectedOptionsKeywordId={
                                        setCurrentSelectedOptionsKeywordId
                                    }
                                    InputKeywordDefaultValues={
                                        InputKeywordDefaultValues
                                    }
                                    defaultValues={defaultValues ?? null}
                                />
                            ) : null}

                            {(mainProduct?.optionalPackage?.length ?? 0) >
                                0 && (
                                <OptionalPackage
                                    packages={
                                        mainProduct?.optionalPackage ?? null
                                    }
                                    defaultValue={
                                        optionalPackageDefaultValue ?? ''
                                    }
                                />
                            )}
                        </Box>

                        {(customErrors?.length ?? 0) > 0
                            ? customErrors?.map((err) => (
                                  <Typography
                                      key={err.key}
                                      variant="body2"
                                      className="error-text"
                                  >
                                      {err.value}
                                  </Typography>
                              ))
                            : null}

                        <Stack className="footer-container">
                            <LoadingButton
                                loading={genrateQuotationLoading}
                                variant="contained"
                                color="info"
                                onClick={() => handleCustomiseSubmit()}
                            >
                                {isQuoteGenerated
                                    ? 'View Quote'
                                    : 'Generate Quote'}
                            </LoadingButton>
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
                PaperProps={{
                    'aria-label': 'Premium Breakup dialog',
                }}
            >
                <PremiumBreakup
                    setShowPremiumBreakup={setShowPremiumBreakup}
                    productName={
                        (mainProduct?.suggestionName?.length ?? 0) > 0
                            ? `${mainProduct?.productName} - ${mainProduct?.suggestionName}`
                            : mainProduct?.productName ?? ''
                    }
                    totalValue={totalValue}
                    quotationId={quotationId ?? ''}
                    premiumTableData={premiumTableData}
                    productID={productID}
                    currentSelectPlanTermMode={
                        currentSelectPlanTermMode ?? null
                    }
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
    '.error-text': {
        marginTop: theme.spacing(1),
        color: theme.palette.error.main,
        fontSize: theme.spacing(1.75),
    },
}))
