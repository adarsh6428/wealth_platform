import { useTheme } from '@mui/material'
import { useCountryContext, useFnaGoalContext } from 'src/providers'
import { ReportFooter } from './ReportFooter'

export const FnaReportPage3 = () => {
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
                    Up next, a deeper look at your{' '}
                    <span
                        style={{ color: theme.palette.common.lightThemeBlue }}
                    >
                        Savings
                    </span>{' '}
                    vs{' '}
                    <span
                        style={{ color: theme.palette.common.lightThemeBlue }}
                    >
                        Debt
                    </span>
                    .
                </p>
                <SavingsAndDebt />
            </div>
            <ReportFooter page={3} />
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

const SavingsAndDebt = () => {
    const theme = useTheme()
    const { allFna } = useFnaGoalContext()
    const { formatCurrency } = useCountryContext()

    const monthlyIncome = allFna?.input?.formValues?.monthlyIncome ?? 0

    const savings = allFna?.input?.formValues?.savings ?? 0
    const recommendedSavings = Math.trunc(0.2 * monthlyIncome)

    const debt = allFna?.input?.formValues?.pendingLoan ?? 0
    const recommendedDebt = Math.trunc(0.3 * savings)

    const ratio = debt / savings
    const debtPercent = Math.trunc(ratio * 100)

    const data = [
        {
            icon: '/assets/icons/toll.svg',
            title: 'Total Savings',
            color:
                savings > recommendedSavings
                    ? theme.palette.common.lightGreen
                    : theme.palette.common.redWarning,
            subtitle: 'vs Ideal Savings',
            yours: formatCurrency(savings ?? 0, {
                notation: 'compact',
            }),
            recommended: `Above ${formatCurrency(recommendedSavings, {
                notation: 'compact',
            })}`,
            image: '/assets/images/report-savings.png',
            chipText: savings > recommendedSavings ? 'Adequate' : 'Inadequate',
            chipColor: savings > recommendedSavings ? '#185A27' : '#6A2320',
        },
        {
            icon: '/assets/icons/credit_score.svg',
            title: 'Total Debt',
            subtitle: 'vs Ideal Debt',
            yours: formatCurrency(debt, {
                notation: 'compact',
            }),
            recommended: `Less than ${formatCurrency(recommendedDebt, {
                notation: 'compact',
            })}`,
            color:
                debt < recommendedDebt
                    ? theme.palette.common.lightGreen
                    : theme.palette.common.redWarning,
            chipText: `${debtPercent}% OF SAVINGS`,
            chipColor: debt < recommendedDebt ? '#185A27' : '#6A2320',
            image: '/assets/images/report-debt.png',
        },
    ]

    const risks = [
        'Financial Instability',
        'Credit Score Impact',
        'Limited Financial Opportunities',
        'Retirement Planning',
    ]
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
            }}
        >
            {data?.map((item) => (
                <div
                    key={item.title}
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
                        src={item.icon}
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
                                color: item.color,
                                margin: 0,
                                fontSize: 24,
                                fontWeight: 800,
                            }}
                        >
                            {item.title}
                        </p>
                        <p
                            style={{
                                opacity: 0.5,

                                margin: 0,
                                fontSize: 14,
                                fontWeight: 400,
                            }}
                        >
                            {item.subtitle}
                        </p>
                        <p
                            style={{
                                opacity: 0.5,
                                margin: 0,
                                marginTop: 16,
                                fontSize: 14,
                                fontWeight: 400,
                            }}
                        >
                            Yours: <b>{item.yours}</b>
                        </p>
                        <p
                            style={{
                                opacity: 0.5,
                                marginTop: 12,
                                margin: 0,
                                fontSize: 14,
                                fontWeight: 400,
                            }}
                        >
                            Recommended: <b>{item.recommended}</b>
                        </p>
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 16,
                            marginLeft: 'auto',
                        }}
                    >
                        <span
                            style={{
                                alignSelf: 'flex-end',
                                width: 'fit-content',
                                backgroundColor: item.chipColor,
                                padding: '5px 10px',
                                borderRadius: 40,
                                fontSize: 12,
                                fontWeight: 700,
                                textTransform: 'uppercase',
                            }}
                        >
                            {item.chipText}
                        </span>
                        <img
                            style={{ objectFit: 'contain', maxHeight: '80px' }}
                            src={item.image}
                            alt="img"
                        />
                    </div>
                </div>
            ))}
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    backgroundColor: theme.palette.background.default,
                    borderRadius: 14,
                    padding: 20,
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    <p
                        style={{
                            margin: 0,
                            fontSize: 24,
                            fontWeight: 800,
                        }}
                    >
                        Savings vs Debt Ratio
                    </p>
                    <p
                        style={{
                            margin: 0,
                            fontSize: 14,
                            fontWeight: 700,
                            textTransform: 'uppercase',
                        }}
                    >
                        What&apos;s at risk?
                    </p>
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8,
                            marginTop: 16,
                        }}
                    >
                        {risks.map((risk) => (
                            <div
                                key={risk}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    gap: 12,
                                }}
                            >
                                <img
                                    src="/assets/icons/emergency.svg"
                                    alt="icon"
                                />
                                <p
                                    style={{
                                        margin: 0,
                                        fontSize: 14,
                                        fontWeight: 400,
                                        opacity: 0.5,
                                    }}
                                >
                                    {risk}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 16,
                        marginLeft: 'auto',
                    }}
                >
                    <span
                        style={{
                            alignSelf: 'flex-end',
                            width: 'fit-content',
                            backgroundColor: theme.palette.common.redWarning,
                            padding: '5px 10px',
                            borderRadius: 40,
                            fontSize: 12,
                            fontWeight: 700,
                            textTransform: 'uppercase',
                        }}
                    >
                        High - {ratio.toFixed(2)}
                    </span>
                    <img
                        style={{ objectFit: 'contain', maxHeight: '80px' }}
                        src="/assets/images/report-sd-ratio.png"
                        alt="img"
                    />
                </div>
            </div>
        </div>
    )
}
