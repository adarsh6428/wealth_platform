import {
    Close,
    KeyboardArrowDownOutlined,
    KeyboardArrowUpOutlined,
} from '@mui/icons-material'
import {
    Chip,
    Collapse,
    Divider,
    Drawer,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { SetStateAction, useState } from 'react'
import { GoalsSchema } from 'src/modules/goalsV2/goals.constants'
import { useCountryContext } from 'src/providers'
import { AllTransaction, Holding } from 'src/utilities'

export const MFHoldingDrawer = ({
    isMFHoldingDrawerOpen,
    setIsMFHoldingDrawerOpen,
    transactions,
    userHoldings,
    holdingSummaryValues,
    customerNames,
}: {
    isMFHoldingDrawerOpen: boolean
    setIsMFHoldingDrawerOpen: React.Dispatch<SetStateAction<boolean>>
    transactions: AllTransaction[]
    userHoldings: Holding[]
    holdingSummaryValues: {
        totalValue: number
        investedValue: number
        amountChange: number
        bseId: string
        xirr: number
    }
    customerNames: string[]
}) => {
    const theme = useTheme()
    const { symbol } = useCountryContext()
    const [isShowingTransactions, setIsShowingTransactions] = useState(false)

    return (
        <Drawer
            open={isMFHoldingDrawerOpen}
            onClose={() => setIsMFHoldingDrawerOpen(false)}
            anchor="right"
            PaperProps={{
                sx: {
                    backgroundColor: 'common.black',
                    padding: '20px',
                    width: '100%',
                    maxWidth: '450px',
                },
            }}
            sx={{
                '& > .MuiBackdrop-root': {
                    background: 'none',
                },
            }}
        >
            <Stack
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
            >
                <Typography variant="h5">More Details</Typography>
                <IconButton onClick={() => setIsMFHoldingDrawerOpen(false)}>
                    <Close />
                </IconButton>
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Stack gap={0.5}>
                <Typography variant="body2">Holders</Typography>
                <Typography variant="body1" fontWeight={700}>
                    {customerNames.join(', ')}
                </Typography>
            </Stack>

            <Stack mt={2}>
                <Stack direction="column" gap={0.7}>
                    <Typography variant="body2">
                        Total Value (as of {format(new Date(), 'dd MMM, yy')})
                    </Typography>
                    <Typography variant="h5" lineHeight={theme.spacing(4)}>
                        {symbol}
                        {holdingSummaryValues.totalValue.toLocaleString(
                            'en-IN'
                        )}
                    </Typography>
                    <Typography
                        variant="caption"
                        sx={{
                            lineHeight: theme.spacing(3),
                            color: 'common.lightGreen',
                        }}
                    >
                        {symbol}
                        {holdingSummaryValues.amountChange} | 1D
                    </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between" mt={2}>
                    <Stack direction="column" flex={1}>
                        <Typography variant="body2">Invested</Typography>
                        <Typography
                            variant="overline"
                            sx={{
                                lineHeight: theme.spacing(3),
                            }}
                        >
                            {symbol}
                            {holdingSummaryValues.investedValue.toLocaleString(
                                'en-IN'
                            )}
                        </Typography>
                    </Stack>
                    <Stack direction="column" flex={1}>
                        <Typography variant="body2">Returns</Typography>
                        <Typography
                            variant="overline"
                            sx={{
                                color:
                                    holdingSummaryValues.totalValue -
                                        holdingSummaryValues.investedValue >
                                    0
                                        ? theme.palette.common.lightGreen
                                        : theme.palette.error.main,
                                lineHeight: theme.spacing(3),
                            }}
                        >
                            {symbol}
                            {parseFloat(
                                (
                                    holdingSummaryValues.totalValue -
                                    holdingSummaryValues.investedValue
                                ).toFixed(2)
                            ).toLocaleString('en-IN')}
                        </Typography>
                    </Stack>
                    <Stack direction="column" flex={1}>
                        <Typography variant="body2">XIRR</Typography>
                        <Typography
                            variant="overline"
                            sx={{
                                color: theme.palette.common.lightGreen,
                                lineHeight: theme.spacing(3),
                            }}
                        >
                            {holdingSummaryValues.xirr ?? '0'}%
                        </Typography>
                    </Stack>
                </Stack>
            </Stack>

            <Stack direction="column" gap={2} py={2}>
                {transactions.length ? (
                    <Stack bgcolor="background.paper" p={2} borderRadius={4}>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            onClick={() =>
                                setIsShowingTransactions((prev) => !prev)
                            }
                        >
                            <Typography variant="h6">
                                Transactions in Progress
                            </Typography>
                            <IconButton sx={{ alignItems: 'center' }}>
                                {!isShowingTransactions ? (
                                    <KeyboardArrowDownOutlined />
                                ) : (
                                    <KeyboardArrowUpOutlined />
                                )}
                            </IconButton>
                        </Stack>
                        <Collapse in={isShowingTransactions}>
                            <Stack direction="column" gap={2}>
                                <Divider />
                                <Stack direction="column" gap={2}>
                                    {transactions.map((t, index) => (
                                        <Stack
                                            direction="column"
                                            gap={1}
                                            key={t.fundName + t.date}
                                        >
                                            {index !== 0 && <Divider />}
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                            >
                                                <Chip
                                                    label="In Progress"
                                                    sx={{
                                                        backgroundColor:
                                                            'warning.light',
                                                        fontWeight: 700,
                                                    }}
                                                />
                                                <Typography
                                                    variant="body2"
                                                    fontSize={11}
                                                >
                                                    {format(
                                                        new Date(t.date),
                                                        'dd MMM, yy'
                                                    )}
                                                </Typography>
                                            </Stack>
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                gap={2}
                                            >
                                                <Typography
                                                    variant="overline"
                                                    textTransform="inherit"
                                                    lineHeight={1.5}
                                                >
                                                    {t.fundName}
                                                </Typography>
                                                <Typography variant="overline">
                                                    {symbol}
                                                    {t.amount}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    ))}
                                </Stack>
                            </Stack>
                        </Collapse>
                    </Stack>
                ) : null}
                <Stack direction="column" gap={2}>
                    {userHoldings?.map((holding) => (
                        <Stack
                            bgcolor="background.paper"
                            borderRadius={4}
                            direction="column"
                            gap={2}
                            p={2}
                            key={holding.schemeCode + holding.folioNumber}
                        >
                            <Stack
                                fontSize={11}
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="body2">
                                    {GoalsSchema[
                                        holding.goal as keyof typeof GoalsSchema
                                    ]?.title ?? 'Independent Purchase'}
                                </Typography>
                                <Typography variant="body2">
                                    {holding.distinctOrderType?.join(', ')}
                                </Typography>
                            </Stack>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                gap={2}
                            >
                                <Typography
                                    lineHeight={1.5}
                                    textTransform="inherit"
                                    variant="overline"
                                >
                                    {holding.schemeName}
                                </Typography>
                                <Typography variant="overline">
                                    {symbol}
                                    {holding.currentValue.toFixed(2)}
                                </Typography>
                            </Stack>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                gap={2}
                                color={
                                    holding.xirr > 0
                                        ? theme.palette.common.lightGreen
                                        : theme.palette.error.main
                                }
                            >
                                <Typography variant="h2" fontSize={11}>
                                    XIRR
                                </Typography>
                                <Typography variant="h2" fontSize={11}>
                                    {holding.xirr > 0 ? '+' : '-'}
                                    {holding.xirr?.toFixed(2)}
                                </Typography>
                            </Stack>
                        </Stack>
                    ))}
                </Stack>
            </Stack>
        </Drawer>
    )
}
