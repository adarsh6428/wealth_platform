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
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { Chart as ChartJS, registerables } from 'chart.js'
import { FC, useId, useMemo } from 'react'
import { Doughnut } from 'react-chartjs-2'
import { useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { useCountryContext, useFNAContext } from 'src/providers'
import { FnaFormContainer } from '..'
import { FNABottomNavContainer } from '../BottomBottomsContainer'

ChartJS.register(...registerables)
export interface IEmergencyFundResultProps {
    result:
        | undefined
        | {
              ideal: number
              current: number
              currentLabel: string
              netEmergencyFundScore: number
              income: number
              spend: number
              savings: number
              gap: number
          }
}

export const EmergencyFundResult: FC<IEmergencyFundResultProps> = ({
    result,
}) => {
    const {
        current = 0,
        ideal = 0,
        currentLabel = '',
        netEmergencyFundScore = 0,
        gap = 0,
        income = 0,
        spend = 0,
        savings = 0,
    } = result ?? {}
    const { getClientFna } = useFNAContext()
    const { customerId } = useParams()
    const { isDesktop } = useViewPort()
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()
    const id = useId()
    const scoreChart = useMemo(
        () => [
            {
                label: 'Current',
                color: theme.palette.common.income,
                value: currentLabel,
            },
            {
                label: 'Gap',
                color: theme.palette.common.spend,
                value: formatCurrency(gap),
            },
        ],
        [
            currentLabel,
            formatCurrency,
            gap,
            theme.palette.common.spend,
            theme.palette.common.income,
        ]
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
        <Stack height="92vh">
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
                        Emergency Fund is{' '}
                        <b>
                            {ideal - current <= 0 ? 'Adequate' : 'Inadequate'}
                        </b>
                    </Typography>
                </Card>
                <Card className="chart-card">
                    <Stack>
                        <Typography>Financial Breakdown</Typography>

                        <Stack flexDirection="row" padding="20px 0px 15px">
                            <Box
                                className="bg-income"
                                width={income.toString().concat('%')}
                                height="10px"
                            />
                            <Box
                                className="bg-spend"
                                width={spend.toString().concat('%')}
                                height="10px"
                            />
                            <Box
                                className="bg-saving"
                                width={savings.toString().concat('%')}
                                height="10px"
                            />
                        </Stack>
                        <Box
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                            }}
                        >
                            <Stack direction="row" alignItems="center">
                                <FiberManualRecord
                                    className="fiberManualRecord"
                                    sx={{
                                        color: theme.palette.common.income,
                                    }}
                                />
                                <Box style={{ paddingLeft: '5px' }}>
                                    <Typography>Income</Typography>
                                </Box>
                            </Stack>
                            <Stack direction="row" alignItems="center">
                                <FiberManualRecord
                                    className="fiberManualRecord"
                                    sx={{
                                        color: theme.palette.common.spend,
                                    }}
                                />
                                <Box style={{ paddingLeft: '5px' }}>
                                    <Typography>Spend</Typography>
                                </Box>
                            </Stack>
                            <Stack direction="row" alignItems="center">
                                <FiberManualRecord
                                    className="fiberManualRecord"
                                    sx={{
                                        color: theme.palette.common.saving,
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
                        <Box sx={{ width: '76px', aspectRatio: 1 }}>
                            <Doughnut
                                options={{
                                    cutout: 22,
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
                                            data: [current, gap],
                                            backgroundColor: scoreChart?.map(
                                                (item) => item.color
                                            ),
                                            borderWidth: 0,
                                        },
                                    ],
                                }}
                            />
                        </Box>
                        <Stack flex={1} sx={{ px: 1.88 }}>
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
                                <Typography
                                    className="fund-val"
                                    paddingLeft="5px"
                                >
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
                                            className="fiberManualRecord"
                                            sx={{
                                                color: item.color,
                                            }}
                                        />
                                        <Typography
                                            variant="body2"
                                            fontSize={11}
                                            alignItems="center"
                                            className="fund-type"
                                            paddingLeft="5px"
                                        >
                                            {item.label}
                                        </Typography>
                                    </Stack>
                                    <Typography className="fund-val">
                                        {item.value}
                                    </Typography>
                                </Stack>
                            ))}
                        </Stack>
                    </Stack>
                    <Divider />
                    <Stack direction="row" alignItems="center" gap={2}>
                        <TryOutlined fontSize="medium" />
                        <Typography>
                            You need to increase your monthly savings by{' '}
                            <strong>{formatCurrency(gap)} /-</strong>
                        </Typography>
                    </Stack>
                </Card>
            </StyledResult>
            {!isDesktop && (
                <FNABottomNavContainer>
                    <Button
                        onClick={() => getClientFna.refetch()}
                        href={`/${customerId}/fna`}
                        variant="text"
                        color="secondary"
                        sx={{ gridColumnStart: 2 }}
                    >
                        BACK HOME
                    </Button>
                    <Button
                        href={`/${customerId}/fna/life-insurance`}
                        variant="text"
                        color="secondary"
                        sx={{ justifySelf: 'flex-end' }}
                    >
                        NEXT
                    </Button>
                </FNABottomNavContainer>
            )}
        </Stack>
    )
}

const CustomButtonContainer = styled(Stack)(({ theme }) => ({
    // position: 'relative',
    // bottom: '-8%',
    textDecoration: 'underline',
    // borderBottom: '1px solid',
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
            paddingTop: theme.spacing(1),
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
        '.bg-income': {
            background: theme.palette.common.income,
        },
        '.bg-spend': {
            background: theme.palette.common.spend,
        },
        '.bg-saving': {
            background: theme.palette.common.saving,
        },
    },
    '.progress': {
        backgroundColor: '#007bff',
        height: '100%',
        transition: 'width 0.3s ease-in-out',
    },
    '.fiberManualRecord': {
        fontSize: '17px',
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
