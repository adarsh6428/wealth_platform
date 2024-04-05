import { Button, Card, Stack, Typography } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { useCountryContext } from 'src/providers'
import {
    IFundDetails,
    TSystematicTransferSchema,
    getFriendlyDateOfMonth,
} from 'src/utilities'
import { CutOffTimings, FREQUENCIES_WITHOUT_DATE } from '..'
import { FundCard } from '../FundCard'

interface ITransferInitiateProps {
    toFund: IFundDetails
    fromFund: Pick<
        IFundDetails,
        | 'mStarID'
        | 'fundName'
        | 'netExpenseRatio'
        | 'dividendReinvestmentFlag'
        | 'ratingOverall'
        | 'return1Yr'
    >
    exitLoad: number
    setActiveStep: React.Dispatch<
        React.SetStateAction<'initial' | 'selection' | 'review'>
    >
}

const FREQUENCY_MAP = {
    DAILY: 'days',
    WEEKLY: 'weeks',
    MONTHLY: 'months',
    QUARTERLY: 'quarters',
    'HALF YEARLY': 'half years',
    YEARLY: 'years',
} as Record<string, string>

export const SystematicTransferInitiate = ({
    fromFund,
    toFund,
    exitLoad,
    setActiveStep,
}: ITransferInitiateProps) => {
    const { formatCurrency } = useCountryContext()
    const { getValues } = useFormContext<TSystematicTransferSchema>()
    const frequency = getValues('frequency')
    return (
        <Stack p={2} pb={1} gap={2.5} flex={1}>
            <Stack gap={1}>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h4">Amount Of...</Typography>
                    <Button
                        onClick={() => setActiveStep('initial')}
                        variant="text"
                        size="small"
                        sx={{
                            fontSize: 14,
                            color: 'primary.contrastText',
                            p: 0,
                            alignItems: 'flex-end',
                        }}
                    >
                        Change
                    </Button>
                </Stack>
                <Card
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        borderRadius: 3,
                        py: 1,
                        px: 2,
                    }}
                >
                    <Typography variant="h6">
                        {formatCurrency(getValues('amount') ?? 0, {
                            maximumFractionDigits: 2,
                        })}
                    </Typography>
                    <Typography variant="body1">
                        {getValues('units') ?? 0} Units
                    </Typography>
                </Card>
                {/* <Typography variant="caption">
                    Exit load:{' '}
                    {formatCurrency(exitLoad, {
                        maximumFractionDigits: 2,
                    })}
                </Typography> */}
            </Stack>
            <Stack gap={1}>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h4">On Dates...</Typography>
                    <Button
                        onClick={() => setActiveStep('initial')}
                        variant="text"
                        size="small"
                        sx={{
                            fontSize: 14,
                            color: 'primary.contrastText',
                            p: 0,
                            alignItems: 'flex-end',
                        }}
                    >
                        Change
                    </Button>
                </Stack>
                <Card
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        borderRadius: 3,
                        py: 1,
                        px: 2,
                    }}
                >
                    <Typography variant="h6" textTransform="capitalize">
                        {FREQUENCIES_WITHOUT_DATE.includes(
                            frequency?.toUpperCase()
                        )
                            ? frequency?.toLowerCase()
                            : getFriendlyDateOfMonth(getValues('date') ?? 1)}
                    </Typography>
                    <Typography variant="h6" textTransform="lowercase">
                        for {getValues('installments')}{' '}
                        {FREQUENCY_MAP[frequency] ?? frequency}
                    </Typography>
                </Card>
            </Stack>
            <Stack gap={1}>
                <Typography variant="h4">Transferring Form...</Typography>
                <FundCard options={{ hideLogo: true }} fund={fromFund} />
            </Stack>
            <Stack gap={1}>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h4">To...</Typography>
                    <Button
                        onClick={() => setActiveStep('selection')}
                        variant="text"
                        size="small"
                        sx={{
                            fontSize: 14,
                            color: 'primary.contrastText',
                            p: 0,
                            alignItems: 'flex-end',
                        }}
                    >
                        Change
                    </Button>
                </Stack>
                <FundCard options={{ hideLogo: true }} fund={toFund} />
            </Stack>
            <CutOffTimings />
        </Stack>
    )
}
