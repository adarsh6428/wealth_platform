import { ThumbUp } from '@mui/icons-material'
import {
    Box,
    Card,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { DoughnutProgress } from 'src/components'
import { useCountryContext, useCustomerContext } from 'src/providers'

interface IFNAReportCardProps {
    title: string
    ideal: number
    current: number
    gap: number
}

export const FNAReportCard = ({
    title,
    ideal,
    current,
    gap,
}: IFNAReportCardProps) => {
    const { formatCurrency } = useCountryContext()
    const { customerData } = useCustomerContext()
    const getValue = () => {
        const percent = (current / ideal) * 100
        switch (true) {
            case percent > 100:
                return 100
            case percent < 1:
                return 0
            default:
                return percent
        }
    }
    const value = getValue()

    const getColor = () => {
        switch (true) {
            case value < 50:
                return 'error.main'
            case value < 75:
                return 'error.dark'
            case value >= 75:
                return 'common.lightGreen'
            default:
                return 'error.main'
        }
    }
    const color = getColor()
    const data = {
        ideal,
        current,
        gap,
    }

    return (
        <Card sx={{ borderRadius: 4 }}>
            <Stack gap={2} p={2}>
                <Typography variant="h6" fontSize={18}>
                    {title}
                </Typography>
                <Stack alignItems="center" direction="row" gap={2}>
                    <DoughnutProgress
                        value={value}
                        aria-label="backup-saving"
                    />
                    <Stack flex={1} gap={1} direction="column">
                        {Object.entries(data).map(([key, val]) => (
                            <Stack
                                key={key}
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Stack
                                    direction="row"
                                    gap={2}
                                    alignItems="center"
                                >
                                    {key !== 'ideal' && (
                                        <Box
                                            sx={{
                                                height: 10,
                                                width: 10,
                                                bgcolor:
                                                    key === 'current'
                                                        ? color
                                                        : 'primary.dark',
                                                borderRadius: '50%',
                                            }}
                                        />
                                    )}
                                    <Typography
                                        variant="body2"
                                        textTransform="capitalize"
                                    >
                                        {key}
                                    </Typography>
                                </Stack>
                                <Typography variant="body2" fontWeight="bold">
                                    {formatCurrency(val, {
                                        notation: 'compact',
                                        maximumFractionDigits: 1,
                                    })}
                                </Typography>
                            </Stack>
                        ))}
                    </Stack>
                </Stack>
                <Divider />
                <Stack direction="row" gap={2} alignItems="center">
                    <IconButton aria-label="thumbUp">
                        {current <= 0 || current < ideal ? (
                            <Box
                                component="img"
                                src="/assets/icons/reviews.svg"
                                alt="reviews"
                            />
                        ) : (
                            <ThumbUp sx={{ color: 'common.lightGreen' }} />
                        )}
                    </IconButton>
                    {current <= 0 || current < ideal ? (
                        <Typography variant="body1">
                            {customerData?.firstName} needs to increase their{' '}
                            {title} by{' '}
                            <b>
                                {formatCurrency(gap, {
                                    notation: 'compact',
                                    maximumFractionDigits: 1,
                                })}
                                /-
                            </b>
                        </Typography>
                    ) : (
                        <Typography variant="body1">
                            Your {title} cover is <b>adequate!</b>
                        </Typography>
                    )}
                </Stack>
            </Stack>
        </Card>
    )
}
