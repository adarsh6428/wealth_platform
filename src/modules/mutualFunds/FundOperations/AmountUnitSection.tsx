import { Box, Button, Stack } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { CurrencyInput, TextInput } from 'src/components'
import { useHoldingsContext } from 'src/providers'

interface AmountUnitSectionProps {
    setIsUnitSelected: (value: React.SetStateAction<boolean>) => void
    isUnitSelected: boolean
    isFieldSwitchDisabled?: boolean
}

export const AmountUnitSection = ({
    isUnitSelected,
    setIsUnitSelected,
    isFieldSwitchDisabled = false,
}: AmountUnitSectionProps) => {
    const form = useFormContext()
    const { holdingDetails } = useHoldingsContext()
    return (
        <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
            gap={2}
        >
            <Button
                fullWidth
                onClick={() => {
                    if (isFieldSwitchDisabled) return
                    form.setValue('amount', '')
                    form.setValue('units', '')
                    form.clearErrors()
                    setIsUnitSelected((p) => !p)
                }}
                variant="text"
                sx={{
                    color: 'common.white',
                    flex: 1,
                    mt: 0.5,
                    justifyContent: 'flex-start',
                    alignSelf: 'flex-start',
                    pl: 0,
                }}
                endIcon={
                    isFieldSwitchDisabled ? null : (
                        <Box
                            component="img"
                            src="/assets/icons/switch_left.svg"
                            sx={{
                                transform: isUnitSelected ? 'scale(1,-1)' : '',
                            }}
                        />
                    )
                }
            >
                {isUnitSelected ? 'Unit' : 'Amount'}
            </Button>
            {isUnitSelected ? (
                <TextInput
                    formControlProps={{
                        sx: {
                            flex: 1,
                        },
                    }}
                    name="units"
                    disabled={form.watch('allRedeem')}
                    sx={{
                        height: '48px',
                        borderRadius: 2,
                    }}
                    size="small"
                    label=""
                    onChangeAction={(value) => {
                        form.setValue(
                            'amount',
                            Math.trunc(
                                Number(value) * (holdingDetails?.nav ?? 0)
                            )
                        )
                        form.setValue('units', !value ? '' : Number(value))
                    }}
                    inputProps={{
                        inputMode: 'numeric',
                        style: {
                            padding: '14px',
                        },
                    }}
                    type="number"
                />
            ) : (
                <CurrencyInput
                    formControlProps={{
                        sx: {
                            flex: 1,
                        },
                    }}
                    sx={{
                        height: '48px',
                        borderRadius: 2,
                    }}
                    size="small"
                    disabled={form.watch('allRedeem')}
                    label=""
                    name="amount"
                    onChangeAction={(value) => {
                        form.setValue(
                            'units',
                            Math.round(
                                (Number(value) / (holdingDetails?.nav ?? 0)) *
                                    100
                            ) / 100
                        )
                    }}
                />
            )}
        </Stack>
    )
}
