import { useTheme } from '@mui/material'
import { useCountryContext, useFnaGoalContext } from 'src/providers'
import { ReportFooter } from '.'

export const FnaReportPage5 = () => {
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
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 16,
                    }}
                >
                    <p
                        style={{
                            margin: 0,
                            fontSize: 36,
                            fontWeight: 900,
                        }}
                    >
                        Let&apos;s check the
                        <span
                            style={{
                                color: theme.palette.common.lightThemeBlue,
                            }}
                        >
                            {' '}
                            funds on hand{' '}
                        </span>
                        for addressing these matters.
                    </p>
                </div>
                <RemainingBudget />
                <ImproveFinancialHealth />
            </div>
            <ReportFooter page={5} />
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

const RemainingBudget = () => {
    const theme = useTheme()
    const { allFna } = useFnaGoalContext()
    const { formatCurrency } = useCountryContext()
    const formValues = allFna?.input?.formValues

    const monthlySpend =
        Number(formValues?.monthlyBills ?? 0) +
        Number(formValues?.monthlyRent ?? 0) +
        Number(formValues?.investmentPerMonth ?? 0) +
        Number(formValues?.monthlyExpenses ?? 0)
    const remainingBudget =
        Number(formValues?.monthlyIncome ?? 0) - monthlySpend
    const friendlyRemainingBudget = remainingBudget < 0 ? 0 : remainingBudget

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'row',
                borderRadius: 14,
                gap: 12,
                padding: 20,
                backgroundColor: theme.palette.background.default,
            }}
        >
            <img
                style={{ alignSelf: 'flex-start', marginTop: 18 }}
                src="/assets/icons/toll-white.svg"
                alt="icon"
            />
            <div
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <p
                    style={{
                        margin: 0,
                        fontSize: 16,
                        fontWeight: 400,
                    }}
                >
                    Remaining Budget
                </p>
                <p
                    style={{
                        margin: 0,
                        fontSize: 18,
                        fontWeight: 800,
                    }}
                >
                    Approx {formatCurrency(friendlyRemainingBudget)}/- per month
                </p>
                <p
                    style={{
                        display: 'inline',
                        opacity: 0.5,
                        margin: 0,
                        marginTop: 16,
                        fontSize: 14,
                        fontWeight: 400,
                    }}
                >
                    Income left after excluding variable expenses + rents + EMIs
                    + investments
                </p>
            </div>

            <img
                style={{ objectFit: 'contain', maxHeight: '100%' }}
                src="/assets/images/fna-report-expense.png"
                alt="img"
            />
        </div>
    )
}

const ImproveFinancialHealth = () => {
    const theme = useTheme()
    const data = [
        {
            title: 'Increase investments',
            chipText: 'beat Inflation',
            description: ['Mutual Funds - Equity / Debt ', ' Fixed Deposits'],
        },
        {
            title: 'Secure Medical Emergency',
            chipText: 'Protection from high costs',
            description: ['Health Insurance'],
        },
        {
            title: 'Start Retirement Planning',
            chipText: 'Take care of future self',
            description: ['Mutual Funds - Equity / Debt ', ' Fixed Deposits'],
        },
    ]
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
            }}
        >
            <p
                style={{
                    margin: 0,
                    fontSize: 24,
                    fontWeight: 800,
                }}
            >
                Here are
                <span
                    style={{
                        color: theme.palette.common.lightThemeBlue,
                    }}
                >
                    {' '}
                    few hand-picked items{' '}
                </span>
                you could
                <span
                    style={{
                        color: theme.palette.common.lightThemeBlue,
                    }}
                >
                    {' '}
                    take up next{' '}
                </span>
                to
                <span
                    style={{
                        color: theme.palette.common.lightThemeBlue,
                    }}
                >
                    {' '}
                    improve{' '}
                </span>{' '}
                your financial health!
            </p>
            <p
                style={{
                    margin: 0,
                    fontSize: 14,
                    fontWeight: 400,
                    opacity: 0.5,
                }}
            >
                Based on your life stage, investment risk tolerance and multiple
                other factors.
            </p>
            {data.map((item) => (
                <div
                    key={item.title}
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 8,
                        justifyContent: 'space-between',
                        padding: 16,
                        borderRadius: 14,
                        backgroundColor: theme.palette.background.default,
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8,
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <img
                                src="/assets/icons/arrow_right_alt.svg"
                                alt="arrow"
                                style={{
                                    height: 24,
                                    width: 20,
                                    marginLeft: '-4px',
                                }}
                            />
                            <p
                                style={{
                                    margin: 0,
                                    fontSize: 18,
                                    fontWeight: 800,
                                }}
                            >
                                {item.title}
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 8,
                            }}
                        >
                            {item.description.map((desc, index) => (
                                <p
                                    key={desc}
                                    style={{
                                        margin: 0,
                                        fontSize: 14,
                                        fontWeight: 400,
                                        opacity: 0.7,
                                    }}
                                >
                                    {index + 1}. {desc}
                                </p>
                            ))}
                        </div>
                    </div>
                    <span
                        style={{
                            alignSelf: 'flex-start',
                            padding: '4px 8px',
                            borderRadius: 40,
                            margin: 0,
                            fontSize: 9,
                            fontWeight: 700,
                            backgroundColor: '#185A27',
                            textTransform: 'uppercase',
                        }}
                    >
                        {item.chipText}
                    </span>
                </div>
            ))}
        </div>
    )
}
