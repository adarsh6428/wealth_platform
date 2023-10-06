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
import { useViewPort } from 'src/hooks'
import { Doughnut } from 'react-chartjs-2'
import { useParams } from 'react-router-dom'
import { useCountryContext } from 'src/providers'
import ProgressBar from '../EmergencyGraph/progressBar'
import { FnaFormContainer } from '..'

ChartJS.register(...registerables)
export interface IEmergencyFundResultProps {
    result:
        | undefined
        | {
              ideal: number
              current: number
              netEmergencyFundScore: number
              //   income: number
              //   spend: number
              //   savings: number
              gap: number
          }
}

export const EmergencyFundResult: FC<IEmergencyFundResultProps> = ({
    result,
}) => {
    const {
        current = 0,
        ideal = 0,
        netEmergencyFundScore = 0,
        gap = 0,
    } = result ?? {}
    console.log('result', result)
    const { customerId } = useParams()
    const { isDesktop } = useViewPort()
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()
    const id = useId()
    const scoreChart = useMemo(
        () => [
            {
                label: 'Current',
                color: 'rgba(0, 156, 197, 1)',
                value: current,
            },
            {
                label: 'Gap',
                color: 'rgba(231, 97, 91, 1)',
                value: gap,
            },
        ],
        [current, gap]
    )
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
        <Stack height="85vh">
            <StyledResult>
                <Card className="score-card">
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Stack>
                            <Typography variant="body1">
                                Emergency Fund
                            </Typography>
                            <Typography variant="h4">Score</Typography>
                        </Stack>
                        <Typography variant="body1">
                            <Typography variant="h4" component="span">
                                {netEmergencyFundScore}
                            </Typography>
                            &nbsp;/&nbsp;20
                        </Typography>
                    </Stack>
                    <Typography variant="body2">
                        Emergency Fund is <b>Adequate</b>
                    </Typography>
                </Card>
                <Card className="chart-card">
                    <Stack>
                        <Typography>Financial Breakdown</Typography>

                        <ProgressBar
                            bgcolor="orange"
                            progress={60}
                            height={20}
                        />

                        <Box
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                            }}
                        >
                            <Stack direction="row" alignItems="center">
                                <FiberManualRecord
                                    fontSize="small"
                                    sx={{
                                        color: 'rgba(0, 156, 197, 1)',
                                    }}
                                />
                                <Box style={{ paddingLeft: '5px' }}>
                                    <Typography>Income</Typography>
                                </Box>
                            </Stack>
                            <Stack direction="row" alignItems="center">
                                <FiberManualRecord
                                    fontSize="small"
                                    sx={{
                                        color: 'rgba(231, 97, 91, 1)',
                                    }}
                                />
                                <Box style={{ paddingLeft: '5px' }}>
                                    <Typography>Spend</Typography>
                                </Box>
                            </Stack>
                            <Stack direction="row" alignItems="center">
                                <FiberManualRecord
                                    fontSize="small"
                                    sx={{
                                        color: 'rgba(28, 199, 244, 1)',
                                    }}
                                />
                                <Box style={{ paddingLeft: '5px' }}>
                                    <Typography>Savings</Typography>
                                </Box>
                            </Stack>
                        </Box>
                    </Stack>
                </Card>

                <Card className="chart-card">
                    <Typography variant="body1">Emergency Fund</Typography>
                    <Stack direction="row" className="chart-grid">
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
                            <Stack
                                key="ideal"
                                flex={1}
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Stack direction="row" alignItems="center">
                                    <Typography
                                        variant="body2"
                                        fontSize={11}
                                        alignItems="center"
                                        className="fund-type"
                                    >
                                        Ideal
                                    </Typography>
                                </Stack>
                                <Typography className="fund-val">
                                    {formatCurrency(ideal)}
                                </Typography>
                            </Stack>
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
                                            className="fund-type"
                                        >
                                            {item.label}
                                        </Typography>
                                    </Stack>
                                    <Typography className="fund-val">
                                        {formatCurrency(item.value)}
                                    </Typography>
                                </Stack>
                            ))}
                        </Stack>
                    </Stack>
                    <Divider />
                    <Stack direction="row" alignItems="center" gap={2}>
                        <TryOutlined fontSize="large" />
                        <Typography>
                            You need to increase your monthly savings by{' '}
                            <strong>{formatCurrency(gap)} /-</strong>
                        </Typography>
                    </Stack>
                </Card>
            </StyledResult>
            {!isDesktop && (
                <CustomButtonContainer>
                    <Button
                        href={`/${customerId}/fna`}
                        variant="text"
                        color="secondary"
                    >
                        BACK HOME
                    </Button>
                </CustomButtonContainer>
            )}
        </Stack>
    )
}

const CustomButtonContainer = styled(Stack)(({ theme }) => ({
    position: 'sticky',
    bottom: '-100%',
    width: '100%',
    justifyContent: 'center',
    margin: 'auto',
}))
const StyledResult = styled(Box)(({ theme }) => ({
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
    padding: theme.spacing(2),
    paddingBottom: theme.spacing(10),
    '.score-card': {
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
            '.fund-type': {
                fontSize: '14px',
                fontWeight: '400',
                lineHeight: '24px',
            },
            '.fund-val': {
                fontSize: '14px',
                lineHeight: '24px',
                fontWeight: '700',
            },
        },
    },
    '.progress': {
        backgroundColor: '#007bff',
        height: '100%',
        transition: 'width 0.3s ease-in-out',
    },
}))

const FnaStyled = styled(Box)(({ theme }) => ({
    '.fixBtn': {
        backgroundColor: '#ED4D46',
        color: '#FFFFFF',
        padding: '6px 6px',
        width: '100%',
    },
}))
