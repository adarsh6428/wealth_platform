import { Star } from '@mui/icons-material'
import { Box, Card, CardProps, Stack, Typography } from '@mui/material'
import { IFundDetails } from 'src/utilities'

interface FundCardProps {
    fund: Pick<
        IFundDetails,
        | 'mStarID'
        | 'fundName'
        | 'netExpenseRatio'
        | 'dividendReinvestmentFlag'
        | 'ratingOverall'
        | 'return1Yr'
    >
    cardProps?: CardProps
    options?: {
        hideLogo?: boolean
    }
}

export const FundCard = ({ fund, cardProps, options }: FundCardProps) => {
    const { sx, ...rest } = cardProps ?? {}
    return (
        <Card
            sx={{ borderRadius: 3, display: 'grid', gap: 1, p: 2, ...sx }}
            {...rest}
        >
            <Stack direction="row" justifyContent="space-between" gap={2}>
                <Stack direction="row" gap={2}>
                    {!options?.hideLogo && (
                        <Box
                            height="45px"
                            minWidth="45px"
                            borderRadius={2}
                            bgcolor="background.default"
                        />
                    )}
                    <Typography
                        variant="overline"
                        textTransform="inherit"
                        lineHeight={2}
                        sx={{
                            wordBreak: 'break-word',
                        }}
                    >
                        {fund.fundName}
                    </Typography>
                </Stack>
                <Stack direction="column">
                    <Typography variant="h6" textAlign="end">
                        {' '}
                        {Number(fund.return1Yr).toFixed(1)}%
                    </Typography>
                    <Typography
                        textAlign="end"
                        variant="subtitle2"
                        fontSize={11}
                    >
                        1Y CAGR
                    </Typography>
                </Stack>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
                <Typography variant="body1" fontSize={11}>
                    Exp. Ratio&nbsp;
                    {Number(fund.netExpenseRatio).toFixed(2)}%
                </Typography>
                <Stack direction="row">
                    {Array.from(
                        {
                            length: Number(fund.ratingOverall),
                        },
                        (_, index) => (
                            <Star
                                key={(fund?.mStarID ?? 0) + index}
                                fontSize="small"
                                sx={{
                                    color: 'common.yellow',
                                }}
                            />
                        )
                    )}
                </Stack>
            </Stack>
        </Card>
    )
}
