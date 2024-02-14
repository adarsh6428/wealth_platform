import { useTheme } from '@mui/material'
import { DoughnutProgress } from 'src/components'
import { useCountryContext, useFnaGoalContext } from 'src/providers'
import { ReportFooter } from './ReportFooter'

export const FnaReportPage4 = () => {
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
                        Your performance across 4
                        <span
                            style={{
                                color: theme.palette.common.lightThemeBlue,
                            }}
                        >
                            {' '}
                            Foundational Pillars{' '}
                        </span>
                        of wealth.
                    </p>
                </div>
                <FnaFoundationSection />
            </div>
            <ReportFooter page={4} />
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
                backgroundColor: '#0A5F75',
            }}
        />
    )
}

const FnaFoundationSection = () => {
    const { allFna, retirementData } = useFnaGoalContext()

    if (!allFna?.output) return null
    const {
        output: { backupSavings, lifeProtection, medical },
    } = allFna
    const actualRetirementGap =
        (retirementData?.formValues?.corpus ?? 0) -
        (retirementData?.formValues?.saved ?? 0)
    const retirementGapToDisplay =
        actualRetirementGap < 0 ? 0 : actualRetirementGap
    const fnaAnalysis = [
        {
            id: 'backupSavings',
            title: 'Backup Savings',
            current: backupSavings?.current ?? 0,
            ideal: backupSavings?.recommended ?? 0,
            gap: backupSavings?.gap < 0 ? 0 : backupSavings?.gap ?? 0,
            subtitle: 'Financial safety for unexpected moments.',
            status:
                backupSavings?.gap < 0
                    ? 'All good here!'
                    : 'We’ll work with you to get this covered by end of month',
        },
        {
            id: 'medical',
            title: 'Medical Emergency',
            current: medical?.current ?? 0,
            ideal: medical?.recommended ?? 0,
            gap: medical?.gap < 0 ? 0 : medical?.gap ?? 0,
            subtitle: 'Wellness coverage for peace of mind.',
            status:
                medical?.gap < 0
                    ? 'All good here!'
                    : 'We’ll work with you to get this covered by end of month',
        },
        {
            id: 'lifeProtection',
            title: 'Life Protection',
            current: lifeProtection?.current ?? 0,
            ideal: lifeProtection?.recommended ?? 0,
            gap: lifeProtection?.gap < 0 ? 0 : lifeProtection?.gap ?? 0,
            subtitle: "Family income protection for life's uncertainties.",
            status:
                lifeProtection?.gap < 0
                    ? 'All good here!'
                    : 'We’ll work with you to get this covered by end of month',
        },
        {
            id: 'retirement',
            title: 'Retirement Fund',
            current: retirementData?.formValues?.saved ?? 0,
            ideal: retirementData?.formValues?.corpus ?? 0,
            gap: retirementGapToDisplay,
            subtitle: 'Savings for a secure retirement.',
            status:
                retirementGapToDisplay < 0
                    ? 'All good here!'
                    : 'We’ll help you to start investing on this by next month',
        },
    ]

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                gap: 16,
            }}
        >
            {fnaAnalysis.map((fna, index) => (
                <FinancialAnalysisCard
                    key={fna.title}
                    index={index + 1}
                    {...fna}
                />
            ))}
        </div>
    )
}

interface IFinancialAnalysisCard {
    index: number
    title: string
    subtitle: string
    current: number
    ideal: number
    gap: number
    id: string
    status: string
}

const FinancialAnalysisCard = ({
    id,
    index,
    title,
    subtitle,
    current,
    ideal,
    gap,
    status,
}: IFinancialAnalysisCard) => {
    const theme = useTheme()
    const { formatCurrency } = useCountryContext()
    const value = !current ? 0 : Math.trunc((current / ideal) * 100)
    const getColor = () => {
        switch (true) {
            case value < 50:
                return '#C54747'
            case value < 75:
                return theme.palette.common.warning
            case value >= 75:
                return theme.palette.success.light
            default:
                return theme.palette.error.main
        }
    }
    const color = getColor()

    return (
        <div
            style={{
                border: value < 50 ? `1px solid ${color}` : 'none',
                borderRadius: 14,
                backgroundColor: theme.palette.background.default,
                display: 'flex',
                flexDirection: 'column',
                padding: 16,
                gap: 8,
            }}
        >
            <div style={{ display: 'flex', flexDirection: 'row', gap: 16 }}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        height: 40,
                        width: 40,
                        backgroundColor: color,
                        borderRadius: '50%',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    {index}
                </div>

                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                        flex: 1,
                    }}
                >
                    <p
                        style={{
                            margin: 0,
                            fontSize: 24,
                            fontWeight: 800,
                        }}
                    >
                        {title}
                    </p>
                    <p
                        style={{
                            margin: 0,
                            fontSize: 14,
                            fontWeight: 400,
                            color: theme.palette.common.lightgrey,
                        }}
                    >
                        {subtitle}
                    </p>
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 16,
                        }}
                    >
                        {!!current && (
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    gap: 8,
                                    alignItems: 'center',
                                }}
                            >
                                <div
                                    style={{
                                        height: 10,
                                        width: 10,
                                        backgroundColor: color,
                                        borderRadius: '50%',
                                    }}
                                />
                                <p
                                    style={{
                                        margin: 0,
                                        fontWeight: 400,
                                        fontSize: 12,
                                    }}
                                >
                                    {value >= 100
                                        ? 'All covered'
                                        : formatCurrency(current, {
                                              notation: 'compact',
                                          })}
                                </p>
                            </div>
                        )}
                        {value < 100 && (
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    gap: 8,
                                    alignItems: 'center',
                                }}
                            >
                                <div
                                    style={{
                                        height: 10,
                                        width: 10,
                                        backgroundColor: !current
                                            ? color
                                            : 'primary.dark',
                                        borderRadius: '50%',
                                    }}
                                />
                                <p
                                    style={{
                                        margin: 0,
                                        fontWeight: 400,
                                        fontSize: 12,
                                    }}
                                >
                                    {formatCurrency(gap, {
                                        notation: 'compact',
                                    })}{' '}
                                    Gap
                                </p>
                            </div>
                        )}
                    </div>
                </div>
                <DoughnutProgress value={value} variant="secondary" />
            </div>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                }}
            >
                <hr style={{ width: '100%', opacity: 0.2 }} />
                <p
                    style={{
                        flex: 1,
                        whiteSpace: 'nowrap',
                        margin: 0,
                        fontSize: 12,
                        fontWeight: 400,
                    }}
                >
                    {status}
                </p>
                <hr style={{ width: '100%', opacity: 0.2 }} />
            </div>
        </div>
    )
}
