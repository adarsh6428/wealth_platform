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
export interface ILifeInsuranceResultProps {
    result:
        | undefined
        | {
              LCIdeal: number
              LCCurrent: number
              netLifeInsuranceScore: number
              income: number
              healthIdeal: number
              healthCurrent: number
              CICurrent: number
              CIIdeal: number
              AccidentalCoverCurrent: number
              AccidentalCoverIdeal: number
          }
}

export const LifeInsuranceResult: FC<ILifeInsuranceResultProps> = ({
    result,
}) => {
    const {
        LCCurrent = 0,
        LCIdeal = 0,
        netLifeInsuranceScore = 0,
        healthCurrent = 0,
        healthIdeal = 0,
        CICurrent = 0,
        CIIdeal = 0,
        AccidentalCoverCurrent = 0,
        AccidentalCoverIdeal = 0,
    } = result ?? {}
    const { getClientFna } = useFNAContext()
    const { customerId } = useParams()
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()
    const { isDesktop } = useViewPort()
    const id = useId()
    const scoreChart = useMemo(
        () => [
            {
                label: 'Current',
                color: 'rgba(0, 156, 197, 1)',
                value: LCCurrent,
            },
            {
                label: 'Gap',
                color: 'rgba(231, 97, 91, 1)',
                value: LCIdeal - LCCurrent,
            },
        ],
        [LCCurrent, LCIdeal]
    )
    const healthScoreChart = useMemo(
        () => [
            {
                label: 'Current',
                color: 'rgba(0, 156, 197, 1)',
                value: healthCurrent,
            },
            {
                label: 'Gap',
                color: 'rgba(231, 97, 91, 1)',
                value: healthIdeal - healthCurrent,
            },
        ],
        [healthIdeal, healthCurrent]
    )
    const CIScoreChart = useMemo(
        () => [
            {
                label: 'Current',
                color: 'rgba(0, 156, 197, 1)',
                value: CICurrent,
            },
            {
                label: 'Gap',
                color: 'rgba(231, 97, 91, 1)',
                value: CIIdeal - CICurrent,
            },
        ],
        [CIIdeal, CICurrent]
    )
    const AccidentalScoreChart = useMemo(
        () => [
            {
                label: 'Current',
                color: 'rgba(0, 156, 197, 1)',
                value: AccidentalCoverCurrent,
            },
            {
                label: 'Gap',
                color: 'rgba(231, 97, 91, 1)',
                value: AccidentalCoverIdeal - AccidentalCoverCurrent,
            },
        ],
        [AccidentalCoverIdeal, AccidentalCoverCurrent]
    )
    const getLIStatus = (Score: number) => {
        let status = ''
        if (Score >= 0 && Score <= 6) {
            status = 'Inadequate'
        } else if (Score >= 7 && Score <= 13) {
            status = 'Adequate'
        } else {
            status = 'Excellent'
        }
        return status
    }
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
                                Life Insurance
                            </Typography>
                            <Typography variant="h4">Score</Typography>
                        </Stack>
                        <Typography variant="body1">
                            <Typography variant="h4" component="span">
                                {netLifeInsuranceScore}
                            </Typography>
                            &nbsp;/&nbsp;20
                        </Typography>
                    </Stack>
                    <Typography variant="body2">
                        Total Insurance Cover is{' '}
                        <b>{getLIStatus(netLifeInsuranceScore)}</b>
                    </Typography>
                </Card>

                <Card className="chart-card">
                    <Typography variant="body1">Life Cover</Typography>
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
                        <Stack flex={1} sx={{ px: 1.88 }}>
                            <Stack
                                key="LCIdeal"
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
                                    {formatCurrency(LCIdeal)}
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
                                            paddingLeft="5px"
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
                        <TryOutlined fontSize="medium" />
                        <Typography>
                            You need to increase your life cover by{' '}
                            <strong>
                                {formatCurrency(
                                    LCIdeal - LCCurrent < 0
                                        ? 0
                                        : LCIdeal - LCCurrent
                                )}
                            </strong>
                        </Typography>
                    </Stack>
                </Card>
                <Card className="chart-card">
                    <Typography variant="body1">Health Cover</Typography>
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
                                    labels: healthScoreChart?.map(
                                        (item) => item.label
                                    ),
                                    datasets: [
                                        {
                                            label: '# of Votes',
                                            data: healthScoreChart?.map(
                                                (item) => item.value
                                            ),
                                            backgroundColor:
                                                healthScoreChart?.map(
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
                                key="healthIdeal"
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
                                    {formatCurrency(healthIdeal)}
                                </Typography>
                            </Stack>
                            {healthScoreChart?.map((item) => (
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
                    <Typography variant="body1">
                        Critical Illness Cover
                    </Typography>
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
                                    labels: CIScoreChart?.map(
                                        (item) => item.label
                                    ),
                                    datasets: [
                                        {
                                            label: '# of Votes',
                                            data: CIScoreChart?.map(
                                                (item) => item.value
                                            ),
                                            backgroundColor: CIScoreChart?.map(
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
                                key="CIideal"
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
                                    {formatCurrency(CIIdeal)}
                                </Typography>
                            </Stack>
                            {CIScoreChart?.map((item) => (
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
                    <Typography variant="body1">
                        Accidental Health Cover
                    </Typography>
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
                                    labels: AccidentalScoreChart?.map(
                                        (item) => item.label
                                    ),
                                    datasets: [
                                        {
                                            label: '# of Votes',
                                            data: AccidentalScoreChart?.map(
                                                (item) => item.value
                                            ),
                                            backgroundColor:
                                                AccidentalScoreChart?.map(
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
                                key="tik"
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
                                    {formatCurrency(AccidentalCoverIdeal)}
                                </Typography>
                            </Stack>
                            {AccidentalScoreChart?.map((item) => (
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
                        <TryOutlined fontSize="medium" />
                        <Typography>
                            You need to increase your life cover by{' '}
                            <strong>
                                {formatCurrency(
                                    healthIdeal +
                                        CIIdeal +
                                        AccidentalCoverIdeal -
                                        healthCurrent -
                                        CICurrent -
                                        AccidentalCoverCurrent <
                                        0
                                        ? 0
                                        : healthIdeal +
                                              CIIdeal +
                                              AccidentalCoverIdeal -
                                              healthCurrent -
                                              CICurrent -
                                              AccidentalCoverCurrent
                                )}{' '}
                                /-
                            </strong>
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
                        href={`/${customerId}/fna/debt-diagnosis`}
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
    // paddingBottom: theme.spacing(10),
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
        '.circleIncome': {
            width: '10px',
            height: '10px',
            background: 'rgba(0, 156, 197, 1)',
            borderRadius: '50%',
        },
        '.circleSpend': {
            width: '10px',
            height: '10px',
            backgroundColor: 'rgba(231, 97, 91, 1)',
            borderRadius: '50%',
        },
        '.circleSavings': {
            width: '10px',
            height: '10px',
            background: 'rgba(28, 199, 244, 1)',
            borderRadius: '50%',
        },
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
    '.fiberManualRecord': {
        fontSize: '17px',
    },
}))
