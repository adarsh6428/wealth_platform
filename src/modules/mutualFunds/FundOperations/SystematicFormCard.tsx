import { Card, Stack, Typography } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { DropDown, TextInput } from 'src/components'
import { useCountryContext } from 'src/providers'
import { LabelWithValue } from 'src/utilities'
import { FREQUENCIES_WITHOUT_DATE } from '..'
import { AmountUnitSection } from './AmountUnitSection'

interface ISystematicTransferFormCard {
    exitLoad: number
    setIsUnitSelected: (value: React.SetStateAction<boolean>) => void
    isUnitSelected: boolean
    options: {
        installmentRange: {
            minimumInstallmentNo: number
            maximumInstallmentNo: number
        }
        frequencyOptions: LabelWithValue<string>[]
        dateOptions?: LabelWithValue<string>[]
    }
    cardType: 'STP' | 'SWP'
    isFieldSwitchDisabled?: boolean
}

export const SystematicFormCard = ({
    exitLoad,
    isUnitSelected,
    setIsUnitSelected,
    options,
    cardType,
    isFieldSwitchDisabled,
}: ISystematicTransferFormCard) => {
    const { formatCurrency } = useCountryContext()
    const form = useFormContext()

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
            <Stack justifyContent="space-between" direction="column" gap={0.5}>
                <AmountUnitSection
                    isUnitSelected={isUnitSelected}
                    setIsUnitSelected={setIsUnitSelected}
                    isFieldSwitchDisabled={isFieldSwitchDisabled}
                />
                <Stack direction="row" gap={1.5} alignItems="center">
                    <DropDown
                        disabled={
                            form?.watch('amount') === 0 ||
                            options.frequencyOptions?.length === 0
                        }
                        sx={{ height: 48, borderRadius: 2 }}
                        variant="dark"
                        name="frequency"
                        options={options.frequencyOptions}
                        label="Frequency"
                        placeholder="Frequency"
                        onChange={(e) => {
                            form.register('date').onChange(e)
                            if (
                                FREQUENCIES_WITHOUT_DATE.includes(
                                    form?.watch('frequency')?.toUpperCase()
                                )
                            ) {
                                form.setValue('date', null)
                            }
                        }}
                    />
                    {!FREQUENCIES_WITHOUT_DATE.includes(
                        form?.watch('frequency')?.toUpperCase()
                    ) && (
                        <DropDown
                            disabled={
                                !form.watch('frequency') ||
                                !options.dateOptions?.length
                            }
                            sx={{ height: 48, borderRadius: 2 }}
                            variant="dark"
                            name="date"
                            options={options.dateOptions ?? []}
                            label="Date"
                            placeholder=" Date"
                        />
                    )}
                </Stack>
                <Stack>
                    <TextInput
                        sx={{ height: 48, borderRadius: 2 }}
                        name="installments"
                        label="Installments"
                        type="number"
                        placeholder="No of installments"
                        onChangeAction={(value) =>
                            form.setValue(
                                'installments',
                                !value ? '' : Number(value)
                            )
                        }
                    />
                    <Typography variant="caption">
                        ( Min {options.installmentRange?.minimumInstallmentNo} ,
                        Max {options.installmentRange?.maximumInstallmentNo} )
                    </Typography>
                </Stack>
                <Stack
                    justifyContent="space-between"
                    direction="row"
                    sx={{ mt: 1 }}
                >
                    <Typography variant="body1" letterSpacing={0}>
                        {`To be ${cardType === 'STP' ? 'transferred' : 'redeemed'}`}
                    </Typography>
                    <Stack>
                        <Typography variant="h6" textAlign="end">
                            {isUnitSelected
                                ? `${form.watch('units') || 0} U`
                                : formatCurrency(form.watch('amount') || 0)}
                        </Typography>
                        <Typography variant="caption" textAlign="end">
                            Exit Load:{' '}
                            {formatCurrency(exitLoad, {
                                maximumFractionDigits: 2,
                            })}
                        </Typography>
                    </Stack>
                </Stack>
            </Stack>
        </Card>
    )
}
