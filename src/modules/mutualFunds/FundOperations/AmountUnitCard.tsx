import { Card, Stack, Typography } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { CheckboxInput } from 'src/components'
import { useCountryContext, useHoldingsContext } from 'src/providers'
import { Nullable } from 'src/utilities'
import { AmountUnitSection } from './AmountUnitSection'

interface IExitLoadData {
    totalLockedUnits: number
    totalRemainingUnits: number
    totalAvailableUnits: number
}

interface IAmountUnitCard {
    type: 'switch' | 'redeem'
    exitLoad: number
    exitLoadData: Nullable<IExitLoadData>
    setIsUnitSelected: (value: React.SetStateAction<boolean>) => void
    isUnitSelected: boolean
    isFieldSwitchDisabled?: boolean
}

export const AmountUnitCard = ({
    type,
    exitLoad,
    exitLoadData,
    isUnitSelected,
    setIsUnitSelected,
    isFieldSwitchDisabled,
}: IAmountUnitCard) => {
    const { formatCurrency } = useCountryContext()
    const { nav } = useHoldingsContext()
    const form = useFormContext()
    const checkboxChangeHandler = () => {
        const allRedeem = form.getValues('allRedeem')
        if (!allRedeem) {
            form.setValue('allRedeem', true)
            form.setValue('units', exitLoadData?.totalAvailableUnits ?? 0)
            form.setValue(
                'amount',
                Number(
                    Math.trunc(
                        (exitLoadData?.totalAvailableUnits ?? 0) * nav * 100
                    ) / 100
                ) // To match value with Backend
            )
            form.clearErrors()
            return
        }
        form.setValue('allRedeem', false)
        form.setValue('units', '')
        form.setValue('amount', '')
        form.clearErrors()
    }

    return (
        <Card
            sx={{
                p: 2,
                mb: 1,
                borderRadius: 4,
                color: 'secondary.main',
                width: '100%',
            }}
        >
            <Stack justifyContent="space-between" direction="column" gap={1}>
                <AmountUnitSection
                    isFieldSwitchDisabled={isFieldSwitchDisabled}
                    isUnitSelected={isUnitSelected}
                    setIsUnitSelected={setIsUnitSelected}
                />
                <Stack
                    direction="row"
                    gap={1}
                    alignItems="center"
                    sx={{
                        backgroundColor: 'background.default',
                        borderRadius: 1,
                        px: '8px',
                    }}
                >
                    <CheckboxInput
                        color="info"
                        onChange={checkboxChangeHandler}
                        label={type === 'switch' ? 'Switch All' : 'Redeem All'}
                        name="allRedeem"
                    />
                </Stack>
                <Stack
                    justifyContent="space-between"
                    direction="row"
                    sx={{ mt: 1 }}
                >
                    <Typography variant="body1" letterSpacing={0}>
                        To be {type === 'switch' ? 'switched' : 'redeemed'}
                    </Typography>
                    <Stack>
                        <Typography variant="h6" textAlign="end">
                            {isUnitSelected
                                ? `${form.watch('units') || 0} U`
                                : formatCurrency(form.watch('amount') ?? 0, {
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2,
                                  })}
                        </Typography>
                        <Typography variant="caption" textAlign="end">
                            Exit Load:{' '}
                            {formatCurrency(
                                Math.trunc((exitLoad ?? 0) * 100) / 100,
                                {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                }
                            )}
                        </Typography>
                    </Stack>
                </Stack>
            </Stack>
        </Card>
    )
}
