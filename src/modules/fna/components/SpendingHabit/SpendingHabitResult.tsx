import {
    FiberManualRecord,
    InsertDriveFile,
    TryOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Divider,
    Stack,
    styled,
    Typography,
    useTheme,
} from '@mui/material'
import { Chart as ChartJS, registerables } from 'chart.js'
import { FC, useId, useMemo } from 'react'
import { Doughnut } from 'react-chartjs-2'
import { useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { useCountryContext } from 'src/providers'
import { FnaFormContainer } from '..'

ChartJS.register(...registerables)
export interface ISpendingHabitResultProps {
    result:
        | undefined
        | {
              income: number
              need: number
              want: number
              totalSpend: number
              incomePercentage: number
              needPercentage: number
              wantPercentage: number
              savingScore: number
              needScore: number
              wantScore: number
              netSpendingHabitScore: number
              other: number
          }
}

export const SpendingHabitResult: FC<ISpendingHabitResultProps> = ({
    result,
}) => {
    const { isDesktop } = useViewPort()

    const {
        need = 0,
        other = 0,
        income = 0,
        want = 0,
        netSpendingHabitScore = 0,
    } = result ?? {}
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()
    const id = useId()
    const scoreChart = useMemo(
        () => [
            { label: 'Need', color: theme.palette.common.white, value: need },
            { label: 'Wants', color: theme.palette.warning.main, value: want },
            { label: 'Others', color: theme.palette.error.main, value: other },
            {
                label: 'Income Left',
                color: theme.palette.success.light,
                value: income - (need + want + other),
            },
        ],
        [
            income,
            need,
            other,
            theme.palette.common.white,
            theme.palette.error.main,
            theme.palette.success.light,
            theme.palette.warning.main,
            want,
        ]
    )
    const { customerId } = useParams()

    if (!result)
        return (
            <FnaFormContainer
                display="flex"
                flexDirection="column"
                flex={1}
                justifyContent="center"
                alignItems="center"
                pb={40}
            >
                <InsertDriveFile sx={{ fontSize: 300 }} />
                <Typography>Result will appear here</Typography>
            </FnaFormContainer>
        )

    return (
        <Stack height="85vh" flex={1}>
            <StyledResult>
                <Card className="score-card">
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Stack>
                            <Typography variant="body1">
                                Spending Habit
                            </Typography>
                            <Typography variant="h4">Score</Typography>
                        </Stack>
                        <Typography variant="body1">
                            <Typography variant="h4" component="span">
                                {netSpendingHabitScore}
                            </Typography>
                            &nbsp;/&nbsp;20
                        </Typography>
                    </Stack>
                    <Typography variant="body2">
                        Spending Habits Are High.
                    </Typography>
                </Card>
                <Card className="chart-card">
                    <Box className="chart-grid">
                        <Box sx={{ width: 120, aspectRatio: 1 }}>
                            <Doughnut
                                options={{
                                    aspectRatio: 1,
                                    plugins: {
                                        legend: {
                                            display: false,
                                        },
                                    },
                                }}
                                id={id}
                                data={{
                                    labels: scoreChart?.map(
                                        (item) => item.label
                                    ),
                                    datasets: [
                                        {
                                            label: '# of Votes',
                                            data: scoreChart?.map(
                                                (item) => item.value
                                            ),
                                            backgroundColor: scoreChart?.map(
                                                (item) => item.color
                                            ),
                                            borderWidth: 0,
                                        },
                                    ],
                                }}
                            />
                        </Box>
                        <Stack flex={1}>
                            {scoreChart?.map((item) => (
                                <Stack
                                    key={item.label}
                                    flex={1}
                                    direction="row"
                                    justifyContent="space-between"
                                >
                                    <Stack direction="row" alignItems="center">
                                        <FiberManualRecord
                                            fontSize="small"
                                            sx={{
                                                color: item.color,
                                            }}
                                        />
                                        <Typography
                                            variant="body2"
                                            fontSize={11}
                                            alignItems="center"
                                        >
                                            {item.label}
                                        </Typography>
                                    </Stack>
                                    <Typography>
                                        {formatCurrency(item.value)}
                                    </Typography>
                                </Stack>
                            ))}
                        </Stack>
                    </Box>
                    <Divider />
                    <Stack direction="row" alignItems="center" gap={2}>
                        <TryOutlined fontSize="large" />
                        <Typography>
                            Your spending habits are high, you can look into
                            reducing your spending to around ₹65,000
                        </Typography>
                    </Stack>
                </Card>
                {!isDesktop && (
                    <Button
                        href={`/${customerId}/fna`}
                        variant="text"
                        color="secondary"
                    >
                        BACK HOME
                    </Button>
                )}
            </StyledResult>
        </Stack>
    )
}

const StyledResult = styled(FnaFormContainer)(({ theme }) => ({
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    paddingBottom: theme.spacing(10),

    '.score-card': {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(1),
        padding: theme.spacing(2),
        borderRadius: theme.spacing(3),
    },
    '.chart-card': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(1),
        padding: theme.spacing(2),
        borderRadius: theme.spacing(3),
        '.chart-grid': {
            display: 'flex',
            gap: theme.spacing(2),
            alignItems: 'center',
        },
    },
    '.button-container': {
        position: 'sticky',
        bottom: 0,
        width: '100%',
        justifyContent: 'center',
    },
}))
