import { Box, Divider, Stack, Typography, alpha, useTheme } from '@mui/material'
import { useCountryContext } from 'src/providers'

interface IBusinessCard {
    score: number
    total: number
    variant: 'high' | 'low'
    description?: string
    scoreLabel?: string
    totalLabel?: string
}

export const BusinessCard: React.FC<IBusinessCard> = ({
    score,
    total,
    variant,
    description,
    scoreLabel = 'Policies Sold',
    totalLabel = 'Total Premium',
}) => {
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()
    return (
        <Stack
            direction="column"
            gap={2}
            borderRadius={4}
            bgcolor="background.paper"
            p={2}
            flex={1}
            width="100%"
        >
            <Stack direction="row" columnGap={3}>
                <Box>
                    <Typography variant="h4" fontWeight={800}>
                        {formatCurrency(total)}
                    </Typography>
                    <Typography
                        variant="body1"
                        color={alpha(theme.palette.common.white, 0.5)}
                    >
                        {totalLabel}
                    </Typography>
                </Box>
                <Box>
                    <Typography variant="h4" fontWeight={800}>
                        {score}
                    </Typography>
                    <Typography
                        variant="body1"
                        color={alpha(theme.palette.common.white, 0.5)}
                    >
                        {scoreLabel}
                    </Typography>
                </Box>
            </Stack>
            {description && (
                <>
                    <Divider />
                    <Stack direction="row">
                        {variant === 'high' ? (
                            <Box
                                component="img"
                                alt="high"
                                src="/assets/icons/arrow_outward.svg"
                            />
                        ) : (
                            <Box
                                component="img"
                                alt="low"
                                src="/assets/icons/arrow_inward.svg"
                            />
                        )}
                        <Typography
                            variant="body1"
                            color={alpha(theme.palette.common.white, 0.5)}
                        >
                            {description}
                        </Typography>
                    </Stack>
                </>
            )}
        </Stack>
    )
}
