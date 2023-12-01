import { InsertDriveFile, TryOutlined } from '@mui/icons-material'
import WarningAmberIcon from '@mui/icons-material/WarningAmber'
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
import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    Title,
    Tooltip,
} from 'chart.js'
import { FC, useId } from 'react'
import { Bar } from 'react-chartjs-2'
import { useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { useCountryContext, useFNAContext } from 'src/providers'
import { FnaFormContainer } from '..'
import { FNABottomNavContainer } from '../BottomBottomsContainer'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)
export interface IDebtDiagnosisResultProps {
    result:
        | undefined
        | {
              netDebtDiagnosisScore: number
              EMILoad: number
              debtBurden: number
              income: number
              emi: number
              loan: number
              savings: number
          }
}

export const DebtDiagnosisResult: FC<IDebtDiagnosisResultProps> = ({
    result,
}) => {
    const {
        netDebtDiagnosisScore = 0,
        EMILoad = 0,
        debtBurden = 0,
        income = 0,
        emi = 0,
        loan = 0,
        savings = 0,
    } = result ?? {}
    const { getClientFna } = useFNAContext()
    const { customerId } = useParams()
    const { isDesktop } = useViewPort()
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()
    const id = useId()
    const options = {
        responsive: true,
        legend: {
            display: false,
        },
        plugins: {
            legend: {
                display: false,
            },
        },
        scales: {
            x: {
                ticks: {
                    color: theme.palette.common.white,
                    maxRotation: 0,
                    minRotation: 0,
                },
            },
            y: {
                display: false,
            },
        },
    }
    const labels = ['Income/m', 'EMIs', 'Loan', 'Total Savings']

    const data = {
        labels,

        datasets: [
            {
                data: [income, emi, loan, savings],
                backgroundColor: [
                    'rgba(255, 255, 255, 1)',
                    'rgba(255,138,0,255)',
                    'rgba(237, 77, 70, 1)',
                    'rgba(255, 255, 255, 1)',
                ],
            },
        ],
    }
    const getDebtStatus = (Score: number) => {
        let status = ''
        if (Score >= 0 && Score <= 6) {
            status = 'High'
        } else if (Score >= 7 && Score <= 13) {
            status = 'Moderate'
        } else {
            status = 'Low'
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
                            <Typography variant="body1">Debt</Typography>
                            <Typography variant="h4">Score</Typography>
                        </Stack>
                        <Typography variant="body1">
                            <Typography variant="h4" component="span">
                                {netDebtDiagnosisScore}
                            </Typography>
                            &nbsp;/&nbsp;20
                        </Typography>
                    </Stack>
                    <Typography variant="body2">
                        Total Debt is{' '}
                        <b>{getDebtStatus(netDebtDiagnosisScore)}</b>
                    </Typography>
                </Card>

                <Card className="chart-card">
                    <Typography variant="body1">
                        Debt Burden Visualisation
                    </Typography>
                    <Box>
                        <Bar options={options} data={data} />
                    </Box>
                    <Divider />
                    <Stack>
                        <Stack direction="row" justifyContent="space-between">
                            <Typography className="card-details-key">
                                EMI Load
                            </Typography>
                            <Typography className="card-details-val">
                                {Math.round(EMILoad)}%
                            </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between">
                            <Typography className="card-details-key">
                                Debt Burden
                            </Typography>
                            <Typography className="card-details-val">
                                {formatCurrency(debtBurden)}
                            </Typography>
                        </Stack>
                    </Stack>
                    <Divider />
                    <Stack>
                        <Stack direction="row" justifyContent="space-between">
                            <Typography className="card-details-key">
                                Risk of Debt Trap
                            </Typography>
                            <Typography
                                className="card-details-val"
                                display="flex"
                            >
                                HIGH <WarningAmberIcon />
                            </Typography>
                        </Stack>
                    </Stack>
                    <Divider />
                    <Stack direction="row" alignItems="center" gap={2}>
                        <TryOutlined fontSize="large" />
                        <Typography>
                            You need a life cover of at least{' '}
                            <strong>xxxxxxxxx</strong> /-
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
                        href={`/${customerId}/fna/spending-habits`}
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
        '.card-details-key': {
            fontSize: '16px',
            fontWeight: '400',
            lineHeight: '24px',
            paddingTop: '10px',
            // paddingBottom: '10px',
        },
        '.card-details-val': {
            fontSize: '16px',
            fontWeight: '700',
            lineHeight: '24px',
            paddingTop: '10px',
            paddingBottom: '10px',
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
