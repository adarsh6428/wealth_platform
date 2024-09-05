import { Grid, Stack, Typography, useTheme } from '@mui/material'
import { ScriptableContext } from 'chart.js'
import { Line } from 'react-chartjs-2'

type ChartWithLabelProps = {
    title: string
    labelText: string
    dateX: string[] | undefined
    scoreY: number[]
}

export const AumSIPChart = ({
    title,
    labelText,
    dateX,
    scoreY,
}: ChartWithLabelProps) => {
    const theme = useTheme()
    const backgroundGradient = (context: ScriptableContext<'line'>) => {
        const { ctx, height } = context.chart
        const gradient = ctx.createLinearGradient(0, 0, 0, height)
        gradient.addColorStop(0, 'rgba(0, 156, 197, .2)')
        gradient.addColorStop(1, 'rgba(0, 156, 197, 0.00)')
        return gradient
    }

    // TODO: set the target condition
    // const isBelowTarget = true

    const GraphData = {
        data: scoreY,
        labels: dateX,
    }

    const compareLastTwoScores = (score: number[]) => {
        if (score.length < 2) {
            return 'Insufficient data'
        }

        const lastScore = score[score.length - 1]
        const secondLastScore = score[score.length - 2]

        if (lastScore > secondLastScore) {
            return 'improving!'
        }
        if (lastScore === secondLastScore) {
            return 'Stagnant.'
        }
        return 'decreasing!'
    }

    const status = compareLastTwoScores(scoreY)

    const getColor = (value: string) => {
        switch (value) {
            case 'improving':
                return {
                    lineColor: '#268653',
                    labelColor: '#185A27',
                }
            case 'Stagnant':
                return {
                    lineColor: '#C3B730',
                    labelColor: '#846C17',
                }
            case 'decreasing':
                return {
                    lineColor: '#F15959',
                    labelColor: '#6A2320',
                }
            default:
                return {
                    lineColor: '#268653',
                    labelColor: '#eb053b',
                }
        }
    }

    const graphTheme = getColor(status.slice(0, -1))

    return (
        <Grid
            item
            component={Stack}
            direction="column"
            gap={1}
            // flex={1}
            xs={12}
            md={4}
            sx={{ paddingTop: '0 !important' }}
        >
            <Typography variant="h6" mb={0.5} fontSize={18}>
                {title}
            </Typography>
            <Stack
                direction="column"
                gap={2}
                p={2}
                // width="100%"
                bgcolor="background.paper"
                borderRadius={4}
                alignItems="center"
                mb={3}
            >
                <Stack
                    direction="row"
                    width="100%"
                    minHeight={250}
                    maxHeight={300}
                >
                    <Line
                        style={{
                            width: '100%',
                            height: '100%',
                        }}
                        options={{
                            maintainAspectRatio: false,
                            scales: {
                                x: {
                                    display: true,
                                },
                                y: {
                                    display: true,
                                    title: {
                                        display: false,
                                    },
                                    grid: {
                                        color: '#485559',
                                    },
                                    ticks: {
                                        callback(value) {
                                            const numericValue = Number(value)

                                            if (Number.isNaN(numericValue)) {
                                                return ''
                                            }

                                            const absValue =
                                                Math.abs(numericValue)
                                            let formattedValue = ''

                                            if (absValue >= 10000000) {
                                                formattedValue = `${(
                                                    numericValue / 10000000
                                                ).toFixed(1)}Cr`
                                            } else if (absValue >= 100000) {
                                                formattedValue = `${(
                                                    numericValue / 100000
                                                ).toFixed(1)}L`
                                            } else if (absValue >= 1000) {
                                                formattedValue = `${(
                                                    numericValue / 1000
                                                ).toFixed(1)}k`
                                            } else {
                                                formattedValue = numericValue
                                                    .toFixed(2)
                                                    .toString()
                                            }

                                            return formattedValue
                                        },
                                        // color: 'blue',
                                    },
                                },
                            },
                            plugins: {
                                legend: {
                                    display: false,
                                },
                            },
                            elements: {
                                point: {
                                    pointStyle: 'circle',
                                    hitRadius: 5,
                                },
                            },
                        }}
                        data={{
                            labels: GraphData.labels,
                            datasets: [
                                {
                                    data: GraphData.data,
                                    fill: 'origin',
                                    // borderColor: isBelowTarget
                                    //     ? `${theme.palette.common.redWarning}`
                                    //     : `${theme.palette.common.incomeLeft}`,
                                    borderColor: `${graphTheme.lineColor}`,
                                    tension: 0,
                                    pointRadius: 1,
                                    borderWidth: 2,
                                    backgroundColor: backgroundGradient,
                                },
                            ],
                        }}
                    />
                </Stack>
                <Typography
                    sx={{
                        backgroundColor: graphTheme.labelColor,
                        padding: theme.spacing(1, 2),
                        width: '100%',
                        borderRadius: 3,
                    }}
                    variant="body1"
                >
                    {status === 'Insufficient data'
                        ? 'Data is not available'
                        : `${labelText} ${status}`}
                </Typography>
            </Stack>
        </Grid>
    )
}
