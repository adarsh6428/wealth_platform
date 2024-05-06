import { Box, Stack, Typography } from '@mui/material'

interface IData {
    labels: string[]
    datasets: {
        label: string
        data: number[]
        backgroundColor: string
        borderRadius: number
    }[]
}
interface BarChartProps {
    data: IData
}
export const BarChart = ({ data }: BarChartProps) => {
    // Determine the maximum value for scaling
    const maxValue = Math.max(...data.datasets.flatMap((item) => item.data))
    return (
        <Stack direction="row" gap={1}>
            <Stack
                justifyContent="space-between"
                flexDirection="column-reverse"
            >
                {Array.from(Array(7).keys()).map((key, index) => {
                    const value = (maxValue / 6) * index
                    return (
                        <Typography
                            key={key}
                            variant="caption"
                            textAlign="right"
                        >
                            {new Intl.NumberFormat('en-US', {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 0,
                            }).format(value)}
                        </Typography>
                    )
                })}
            </Stack>
            <Stack
                flex={1}
                direction="row"
                sx={{
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    height: 280,
                }}
                gap={2}
                px={0.5}
                border="1px solid"
                borderColor="#00000073"
                className="bar-chart"
            >
                {data.labels.map((label, index) => (
                    <Stack
                        direction="row"
                        width="100%"
                        height="100%"
                        flex={1}
                        gap={0.6}
                        key={label}
                        position="relative"
                    >
                        {data.datasets.map((item) => {
                            const value = item.data[index]
                            return (
                                <Stack
                                    key={item.label + value}
                                    width="100%"
                                    height="100%"
                                    flex={1}
                                    justifyContent="flex-end"
                                >
                                    <Typography
                                        variant="caption"
                                        sx={{
                                            textAlign: 'center',
                                        }}
                                    >
                                        {new Intl.NumberFormat('en-US', {
                                            minimumFractionDigits: 0,
                                            maximumFractionDigits: 0,
                                            notation: 'compact',
                                        }).format(value)}
                                    </Typography>
                                    <Box
                                        sx={{
                                            backgroundColor:
                                                item.backgroundColor,
                                            // my: 0.5,
                                            borderRadius: `${item.borderRadius}px ${item.borderRadius}px 0 0`,
                                            // transition: 'height 0.5s',
                                            height: `${(value / maxValue) * 100}%`,
                                        }}
                                        key={item.label + value}
                                        className="bar"
                                    />
                                </Stack>
                            )
                        })}
                        <Typography
                            position="absolute"
                            bottom="-24px"
                            key={label}
                            variant="caption"
                            sx={{
                                textAlign: 'center',
                                width: '100%',
                            }}
                        >
                            {label}
                        </Typography>
                    </Stack>
                ))}
            </Stack>
        </Stack>
    )
}
