import { Button, Card, Stack, Typography } from '@mui/material'
import { useCountryContext } from 'src/providers'
import { IFundDetails } from 'src/utilities'
import { CutOffTimings } from '..'
import { FundCard } from '../FundCard'

interface ISwitchInitiateProps {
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
    amount: number
    units: number
    exitLoad: number
    setActiveStep: React.Dispatch<
        React.SetStateAction<'initial' | 'selection' | 'review'>
    >
}

export const SwitchInitiate = ({
    fromFund,
    toFund,
    amount,
    units,
    exitLoad,
    setActiveStep,
}: ISwitchInitiateProps) => {
    const { formatCurrency } = useCountryContext()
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
                        {formatCurrency(amount, {
                            maximumFractionDigits: 2,
                        })}
                    </Typography>
                    <Typography variant="body1">{units} Units</Typography>
                </Card>
                <Typography variant="caption">
                    Exit load:{' '}
                    {formatCurrency(exitLoad, {
                        maximumFractionDigits: 2,
                    })}
                </Typography>
            </Stack>
            <Stack gap={1}>
                <Typography variant="h4">To be Switched Form...</Typography>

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
