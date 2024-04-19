import { useTheme } from '@mui/material'
import {
    BarControllerChartOptions,
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    CoreChartOptions,
    DatasetChartOptions,
    ElementChartOptions,
    Legend,
    LinearScale,
    PluginChartOptions,
    ScaleChartOptions,
    Title,
    Tooltip,
} from 'chart.js'
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { _DeepPartialObject } from 'node_modules/chart.js/dist/types/utils'
import { Bar } from 'react-chartjs-2'
import { useCountryContext, useFnaGoalContext } from 'src/providers'
import { BarChart } from './BarChart'
import { ReportFooter } from './ReportFooter'

export const FnaReportPage2 = () => {
    const theme = useTheme()
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                backgroundColor: '#000',
                minHeight: 900,
                height: '100%',
                width: 640,
                aspectRatio: '1 / 1.414',
            }}
        >
            <Header />
            <div
                style={{
                    padding: '20px',
                    zIndex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    marginTop: '-185px',
                    height: '100%',
                    backgroundImage: 'url(/assets/images/report_bg.png)',
                    backgroundSize: '391px 65px',
                    backgroundPositionX: 'left',
                    backgroundPositionY: 'bottom',
                    backgroundRepeat: 'no-repeat',
                    gap: 24,
                }}
            >
                <p
                    style={{
                        margin: 0,
                        fontSize: 36,
                        fontWeight: 900,
                    }}
                >
                    First, let&apos;s take a look at your{' '}
                    <span
                        style={{ color: theme.palette.common.lightThemeBlue }}
                    >
                        Spends
                    </span>{' '}
                    &
                    <span
                        style={{ color: theme.palette.common.lightThemeBlue }}
                    >
                        {' '}
                        Investments
                    </span>
                    .
                </p>
                <FinancialChart />
                <GoodHabits />
            </div>
            <ReportFooter page={2} />
        </div>
    )
}

const Header = () => {
    const theme = useTheme()
    return (
        <div
            style={{
                height: '185px',
                zIndex: 0,
                backgroundImage: 'url(/assets/images/report-logo.png)',
                backgroundSize: 'contain',
                backgroundPositionX: 'right',
                backgroundRepeat: 'no-repeat',
                backgroundColor: theme.palette.common.darkBlue,
            }}
        />
    )
}

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const labels = ['Rent', 'EMIs', 'Expenses', 'Investments']

const FinancialChart = () => {
    const { formatCurrency } = useCountryContext()
    const theme = useTheme()
    const { allFna } = useFnaGoalContext()

    const input = allFna?.input

    const monthlyIncome = Number(input?.formValues?.monthlyIncome ?? 0)
    const emi = Number(input?.formValues?.monthlyBills ?? 0)
    const rent = Number(input?.formValues?.monthlyRent ?? 0)
    const investment = Number(input?.formValues?.investmentPerMonth ?? 0)
    const expenses = Number(input?.formValues?.monthlyExpenses ?? 0)
    const customerData = [rent, emi, expenses, investment]

    const suggestedRent = monthlyIncome * 0.3
    const suggestedEmi = monthlyIncome * 0.3
    const suggestedExpense = monthlyIncome * 0.2
    const suggestedInvestment = monthlyIncome * 0.2
    const suggestedData = [
        suggestedRent,
        suggestedEmi,
        suggestedExpense,
        suggestedInvestment,
    ]
    const options: _DeepPartialObject<
        CoreChartOptions<'bar'> &
            ElementChartOptions<'bar'> &
            PluginChartOptions<'bar'> &
            DatasetChartOptions<'bar'> &
            ScaleChartOptions<'bar'> &
            BarControllerChartOptions
    > = {
        responsive: true,
        color: '#fff',
        scales: {
            y: {
                ticks: {
                    // display: false,

                    color: 'white',
                },
            },
            x: {
                min: -100,
                ticks: {
                    color: 'white',
                },
            },
        },
        plugins: {
            tooltip: {
                enabled: false,
            },
            datalabels: {
                formatter: (value) =>
                    new Intl.NumberFormat('en-US', {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0,
                        notation: 'compact',
                    }).format(value),
                display: true,
                color: '#fff',
                anchor: 'end',
                align: 'end',
            },
            legend: {
                display: false,
            },
            title: {
                display: false,
            },

            // colors: {
            //     enabled: true,
            //     forceOverride: true,
            // },
        },
    }
    const data = {
        labels: ['Rent', 'EMIs', 'Expenses', 'Investments'],
        datasets: [
            {
                label: 'Yours',
                data: customerData,
                backgroundColor: theme.palette.info.dark,
                borderRadius: 14,
                // color: theme.palette.common.white,
            },
            {
                label: 'Suggested*',
                data: suggestedData,
                borderRadius: 8,
                backgroundColor: theme.palette.success.light,
                // color: theme.palette.common.white,
            },
        ],
    }

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
                backgroundColor: theme.palette.background.default,
                borderRadius: 8,
                padding: 20,
            }}
        >
            <div>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 20,
                    }}
                >
                    <div style={{ display: 'flex', gap: 20 }}>
                        <div style={{ display: 'flex', gap: 8 }}>
                            <div
                                style={{
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '50%',
                                    backgroundColor: theme.palette.info.dark,
                                }}
                            />
                            <p
                                style={{
                                    margin: 0,
                                    fontSize: 14,
                                    fontWeight: 400,
                                }}
                            >
                                Yours
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                            <div
                                style={{
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '50%',
                                    backgroundColor:
                                        theme.palette.success.light,
                                }}
                            />
                            <p
                                style={{
                                    margin: 0,
                                    fontSize: 14,
                                    fontWeight: 400,
                                }}
                            >
                                Suggested*
                            </p>
                        </div>
                    </div>
                    <p
                        style={{
                            margin: 0,
                            fontWeight: 400,
                            fontSize: '14px',
                            opacity: 0.5,
                        }}
                    >
                        All values in ₹
                    </p>
                </div>
                <Bar
                    options={options}
                    data={data}
                    plugins={[ChartDataLabels]}
                />
                <BarChart data={data} />
            </div>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                }}
            >
                <p
                    style={{
                        margin: 0,
                        fontSize: 14,
                        fontWeight: 400,
                    }}
                >
                    As of March 2024
                </p>
                <p
                    style={{
                        margin: 0,
                        fontSize: 12,
                        fontWeight: 400,
                        opacity: 0.5,
                    }}
                >
                    *Suggested values are by research & knowledge from
                    WealthRight&apos;s expertise only.
                </p>
            </div>
        </div>
    )
}

const GoodHabits = () => {
    const theme = useTheme()
    const { allFna } = useFnaGoalContext()

    const input = allFna?.input

    const monthlyIncome = Number(input?.formValues?.monthlyIncome ?? 0)
    const emi = Number(input?.formValues?.monthlyBills ?? 0)
    const rent = Number(input?.formValues?.monthlyRent ?? 0)
    const investment = Number(input?.formValues?.investmentPerMonth ?? 0)
    const expenses = Number(input?.formValues?.monthlyExpenses ?? 0)

    const suggestedRent = monthlyIncome * 0.3
    const suggestedEmi = monthlyIncome * 0.3
    const suggestedExpense = monthlyIncome * 0.2
    const suggestedInvestment = monthlyIncome * 0.2

    const data = [
        {
            icon: '/assets/icons/credit_card_off.svg',
            title: 'Lowering Expenses',
            current: `${Math.trunc((expenses / monthlyIncome) * 100)}% of income`,
            suggested: '< 20% of income',
        },
        {
            icon: '/assets/icons/card_membership.svg',
            title: 'Increasing Investments',
            current: `${Math.trunc((0 / monthlyIncome) * 100)}% of income`,
            suggested: 'Min. 10% of income',
        },
    ]

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
            }}
        >
            <p
                style={{
                    margin: 0,
                    fontSize: 14,
                    fontWeight: 700,
                    opacity: 0.5,
                }}
            >
                Based on the above,
            </p>
            <p
                style={{
                    margin: 0,
                    fontSize: 24,
                    fontWeight: 800,
                }}
            >
                Some{' '}
                <span style={{ color: theme.palette.info.light }}>
                    Good Habits
                </span>{' '}
                which could be brought in.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {data.map((item) => (
                    <div
                        key={item.title}
                        style={{
                            padding: 16,
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 16,
                            borderRadius: '14px',
                            backgroundColor: theme.palette.background.default,
                        }}
                    >
                        <img
                            src={item.icon}
                            alt={item.title}
                            style={{ width: 24, height: 24 }}
                        />
                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 4,
                            }}
                        >
                            <p
                                style={{
                                    margin: 0,
                                    fontSize: 16,
                                    fontWeight: 700,
                                }}
                            >
                                {item.title}
                            </p>
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    gap: 8,
                                    alignItems: 'center',
                                    opacity: 0.5,
                                }}
                            >
                                <p
                                    style={{
                                        margin: 0,
                                        fontSize: 14,
                                        fontWeight: 400,
                                    }}
                                >
                                    Current: {item.current}
                                </p>
                                <div
                                    style={{
                                        height: '12px',
                                        width: '1px',
                                        borderLeft: '1px solid ',
                                    }}
                                />
                                <p
                                    style={{
                                        margin: 0,
                                        fontSize: 14,
                                        fontWeight: 400,
                                    }}
                                >
                                    Suggested: {item.suggested}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
