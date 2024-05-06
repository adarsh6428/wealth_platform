import { LoadingButton } from '@mui/lab'
import { Box, Container, Stack, Typography, styled } from '@mui/material'
import { useCallback, useMemo } from 'react'
import { FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { ButtonContainer, Header, LoadingAnimation } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useOverrideFlutterBack } from 'src/hooks/useOverrideFlutterBack'
import { useCountryContext } from 'src/providers'
import { CutOffTimings } from '..'
import { SelectNewFund } from './SelectNewFund'
import { SystematicFormCard } from './SystematicFormCard'
import { SystematicTransferInitiate } from './SystematicTransferInitiate'
import { UnitBreakDown } from './UnitBreakDown'
import { useSystematicTransfer } from './hooks/useSystematicTransfer'

export const SystematicTransferPlan = () => {
    const { formatCurrency } = useCountryContext()
    const navigate = useNavigate()
    const {
        form,
        handleSwitchSubmit,
        exitLoadData,
        holdingDetails,
        isUnitSelected,
        setIsUnitSelected,
        postToCart,
        exitLoad,
        activeStep,
        setActiveStep,
        selectedFundId,
        selectedFund,
        currentFund,
        handleSelectFund,
        fundsToDisplay,
        loadMore,
        hasMore,
        onSearchChange,
        search,
        frequencyOptions,
        dateOptions,
        installmentRange,
        amountRange,
        isAPIsLoading,
        isAllowed,
    } = useSystematicTransfer()

    const handleNext = useCallback(() => {
        switch (activeStep) {
            case 'initial': {
                form.handleSubmit(() => setActiveStep('selection'))()
                break
            }
            case 'selection': {
                if (selectedFundId) {
                    setActiveStep('review')
                }
                break
            }
            case 'review': {
                if (selectedFundId && selectedFund && currentFund) {
                    handleSwitchSubmit()
                }
                break
            }
            default:
                setActiveStep('initial')
        }
    }, [
        currentFund,
        form,
        handleSwitchSubmit,
        selectedFundId,
        setActiveStep,
        selectedFund,
        activeStep,
    ])

    const unitsBreakdownData = useMemo(
        () => [
            {
                id: 'total',
                label: 'Total',
                unitVal: exitLoadData?.totalRemainingUnits ?? 0,
                amount:
                    (exitLoadData?.totalRemainingUnits ?? 0) *
                    (Math.trunc((holdingDetails?.nav ?? 0) * 100) / 100), // To match value with Backend
            },
        ],
        [exitLoadData?.totalRemainingUnits, holdingDetails?.nav]
    )

    const onBack = useCallback(() => {
        switch (activeStep) {
            case 'initial':
                navigate(-1)
                break
            case 'selection':
                setActiveStep('initial')
                break
            case 'review':
                setActiveStep('selection')
                break
            default:
                navigate(-1)
                break
        }
    }, [navigate, setActiveStep, activeStep])

    useOverrideFlutterBack({
        onBack,
        shouldOverride: true,
    })
    const { isDesktop } = useViewPort()

    const isUnitDisplay = useMemo(
        () =>
            isAllowed.amount && isAllowed.unit
                ? isUnitSelected
                : isAllowed.unit,
        [isAllowed.amount, isAllowed.unit, isUnitSelected]
    )
    return (
        <Container sx={{ px: 0 }}>
            <Stack minHeight="100dvh">
                <Header
                    options={{
                        text: {
                            title: 'Systematic Transfer Plan',
                            subtitle:
                                holdingDetails?.bseschememaster?.schemename ??
                                '',
                        },
                        iconAction: {
                            primary: onBack,
                        },
                    }}
                />
                {isAPIsLoading ? (
                    <LoadingAnimation />
                ) : (
                    <FormProvider {...form}>
                        <StyledForm
                            component="form"
                            className="hide-scrollbars"
                        >
                            {activeStep === 'review' &&
                                currentFund &&
                                selectedFund && (
                                    <Stack flex={1}>
                                        <SystematicTransferInitiate
                                            toFund={selectedFund}
                                            fromFund={currentFund}
                                            exitLoad={exitLoad}
                                            setActiveStep={setActiveStep}
                                        />
                                        <ButtonContainer>
                                            <Stack
                                                direction="column"
                                                gap={1}
                                                width="100%"
                                            >
                                                <LoadingButton
                                                    key="sendAuthLink"
                                                    loading={
                                                        postToCart.isLoading
                                                    }
                                                    onClick={handleNext}
                                                    fullWidth
                                                    variant="outlined"
                                                >
                                                    Send Authorization Link
                                                </LoadingButton>
                                            </Stack>
                                        </ButtonContainer>
                                    </Stack>
                                )}
                            {activeStep === 'selection' && (
                                <SelectNewFund
                                    title="Transfer"
                                    selectedFund={selectedFundId}
                                    currentFund={currentFund}
                                    funds={fundsToDisplay}
                                    hasMore={hasMore}
                                    loadMore={loadMore}
                                    onCardClick={handleSelectFund}
                                    onSearchChange={onSearchChange}
                                    search={search}
                                    handleNext={handleNext}
                                />
                            )}
                            {activeStep === 'initial' && (
                                <>
                                    <Stack height="100%" gap={2} p={2}>
                                        <Stack>
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                                sx={{ mb: 1 }}
                                            >
                                                <Typography variant="h4">
                                                    Syst. Transfers
                                                </Typography>
                                                <Typography variant="caption">
                                                    Min.{' '}
                                                    {isUnitDisplay
                                                        ? (
                                                              amountRange.minimumAmount /
                                                              (holdingDetails?.nav ??
                                                                  1)
                                                          ).toFixed(2)
                                                        : formatCurrency(
                                                              amountRange.minimumAmount
                                                          )}
                                                </Typography>
                                            </Stack>
                                            <Stack direction="row">
                                                <SystematicFormCard
                                                    exitLoad={exitLoad}
                                                    setIsUnitSelected={
                                                        setIsUnitSelected
                                                    }
                                                    options={{
                                                        installmentRange,
                                                        frequencyOptions,
                                                        dateOptions,
                                                    }}
                                                    cardType="STP"
                                                    isUnitSelected={
                                                        isUnitDisplay
                                                    }
                                                    isFieldSwitchDisabled={
                                                        !isAllowed.amount ||
                                                        !isAllowed.unit
                                                    }
                                                />
                                            </Stack>
                                        </Stack>
                                        <UnitBreakDown
                                            unitsBreakdownData={
                                                unitsBreakdownData
                                            }
                                            highlightId="total"
                                        />
                                    </Stack>
                                    <CutOffTimings mb={10} px={2} />
                                    <ButtonContainer
                                        sx={{
                                            position: 'fixed !important',
                                            width: isDesktop
                                                ? '1150px'
                                                : '100%',
                                            left: isDesktop ? 'auto' : 0,
                                        }}
                                    >
                                        <Stack
                                            direction="row"
                                            gap={1}
                                            width="100%"
                                            sx={{
                                                justifyContent: isDesktop
                                                    ? 'flex-end !important'
                                                    : 'inherit',
                                            }}
                                        >
                                            <LoadingButton
                                                key="sendAuthLink"
                                                loading={postToCart.isLoading}
                                                onClick={handleNext}
                                                fullWidth
                                                variant="outlined"
                                                sx={{
                                                    maxWidth: isDesktop
                                                        ? '250px'
                                                        : 'inherit',
                                                }}
                                            >
                                                Next Step
                                            </LoadingButton>
                                        </Stack>
                                    </ButtonContainer>
                                </>
                            )}
                        </StyledForm>
                    </FormProvider>
                )}
            </Stack>
        </Container>
    )
}

const StyledForm = styled(Box)(({ theme }) => ({
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
}))
