import { LoadingButton } from '@mui/lab'
import { Box, Container, Stack, Typography } from '@mui/material'
import { useMemo } from 'react'
import { FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {
    ButtonContainer,
    DropDown,
    Header,
    LoadingAnimation,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCountryContext } from 'src/providers'
import { CutOffTimings, SystematicFormCard, useSystematicWithdrawal } from '..'
import { UnitBreakDown } from './UnitBreakDown'

export function SystematicWithdrawalPlan() {
    const { formatCurrency } = useCountryContext()
    const navigate = useNavigate()

    const {
        form,
        handleSubmit,
        bankAccountOptions,
        exitLoadData,
        holdingDetails,
        isUnitSelected,
        setIsUnitSelected,
        postToCart,
        exitLoad,
        dateOptions,
        frequencyOptions,
        installmentRange,
        amountRange,
        isAPIsLoading,
        isAllowed,
    } = useSystematicWithdrawal()

    const unitsBreakdownData = useMemo(
        () => [
            {
                id: 'locked',
                label: 'Locked Units',
                unitVal: exitLoadData?.totalLockedUnits ?? 0,
                amount:
                    (exitLoadData?.totalLockedUnits ?? 0) *
                    (Math.trunc((holdingDetails?.nav ?? 0) * 100) / 100), // To match value with Backend
            },
            {
                id: 'redemption',
                label: 'For Redemption',
                unitVal: exitLoadData?.totalAvailableUnits ?? 0,
                amount:
                    (exitLoadData?.totalAvailableUnits ?? 0) *
                    (Math.trunc((holdingDetails?.nav ?? 0) * 100) / 100), // To match value with Backend
            },
            {
                id: 'total',
                label: 'Total Units',
                unitVal: exitLoadData?.totalRemainingUnits ?? 0,
                amount:
                    (exitLoadData?.totalRemainingUnits ?? 0) *
                    (Math.trunc((holdingDetails?.nav ?? 0) * 100) / 100), // To match value with Backend
            },
        ],
        [
            exitLoadData?.totalAvailableUnits,
            exitLoadData?.totalLockedUnits,
            exitLoadData?.totalRemainingUnits,
            holdingDetails?.nav,
        ]
    )
    const { isDesktop } = useViewPort()

    return (
        <Container sx={{ px: 0 }}>
            <Header
                options={{
                    text: {
                        title: 'Systematic Withdrawal Plan',
                        subtitle:
                            holdingDetails?.bseschememaster?.schemename ?? '',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            {isAPIsLoading ? (
                <LoadingAnimation />
            ) : (
                <FormProvider {...form}>
                    <Box
                        component="form"
                        className="hide-scrollbars"
                        onSubmit={handleSubmit}
                    >
                        <Stack height="100%" gap={2} p={2} mb={16}>
                            <Stack>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    sx={{ mb: 1 }}
                                >
                                    <Typography variant="h4">
                                        Syst. Withdrawals
                                    </Typography>
                                    <Typography variant="caption">
                                        Min.{' '}
                                        {isUnitSelected
                                            ? Math.ceil(
                                                  amountRange.minimumAmount /
                                                      (holdingDetails?.nav ?? 1)
                                              )
                                            : formatCurrency(
                                                  amountRange.minimumAmount
                                              )}
                                    </Typography>
                                </Stack>
                                <Stack direction="row">
                                    <SystematicFormCard
                                        options={{
                                            dateOptions,
                                            frequencyOptions,
                                            installmentRange,
                                        }}
                                        exitLoad={exitLoad}
                                        isUnitSelected={isUnitSelected}
                                        setIsUnitSelected={setIsUnitSelected}
                                        cardType="SWP"
                                        isFieldSwitchDisabled={
                                            !isAllowed.amount || !isAllowed.unit
                                        }
                                    />
                                </Stack>
                            </Stack>
                            <UnitBreakDown
                                unitsBreakdownData={unitsBreakdownData}
                                highlightId="redemption"
                            />
                            <CutOffTimings mb={2.5} />
                        </Stack>
                        <ButtonContainer
                            sx={{
                                position: 'fixed !important',
                                width: isDesktop ? '1150px' : '100%',
                                left: isDesktop ? 'auto' : 0,
                            }}
                        >
                            <Stack
                                direction={isDesktop ? 'row' : 'column'}
                                gap={1}
                                width="100%"
                            >
                                <DropDown
                                    name="bankAccount"
                                    options={bankAccountOptions}
                                    label=""
                                    sx={{
                                        backgroundColor: 'transparent',
                                        fontWeight: 700,
                                    }}
                                    variant="dark"
                                    placeholder="Select Bank Account"
                                />
                                <LoadingButton
                                    key="sendAuthLink"
                                    loading={postToCart.isLoading}
                                    type="submit"
                                    fullWidth
                                    variant="outlined"
                                >
                                    START SYSTEMATIC WITHDRAWAL
                                </LoadingButton>
                            </Stack>
                        </ButtonContainer>
                    </Box>
                </FormProvider>
            )}
        </Container>
    )
}
