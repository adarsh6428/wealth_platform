import { useTheme } from '@mui/material'
import { useCustomerContext, useFnaGoalContext } from 'src/providers'
import { ReportFooter } from '.'
import { ERiskProfileCode, RiskProfileObj } from '../../constants'

export const FnaReportPage1 = () => (
    <div
        style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: 900,
            height: '100%',
            width: 640,
            position: 'relative',
            aspectRatio: 1 / 1.414,
            backgroundColor: '#000',
        }}
    >
        <FnaReportSummarySection />
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                flex: 1,
                padding: '0 20px 20px 20px',
                gap: 32,
                backgroundImage: 'url(/assets/images/report_bg.png)',
                backgroundSize: '391px 65px',
                backgroundPositionX: 'right',
                backgroundPositionY: 'bottom',
                backgroundRepeat: 'no-repeat',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24,
                }}
            >
                <hr style={{ width: '100%', opacity: 0.15 }} />

                <p
                    style={{
                        margin: 0,
                        fontSize: 16,
                        opacity: 0.5,
                        fontWeight: 400,
                    }}
                >
                    Thank you for discussing your financial profile with our
                    agent, Rohan. Here&apos;s our assessment and ideas for
                    growing your wealth faster!
                </p>
                <FNAScore />
            </div>
            <CustomerProfileSection />
        </div>
        <ReportFooter page={1} />
    </div>
)

const CustomerProfileSection = () => {
    const { customerData, userAge, permanentAddress } = useCustomerContext()
    const { allFna } = useFnaGoalContext()
    const riskProfile = allFna?.output?.riskProfile
    const riskToDisplay = RiskProfileObj[riskProfile as ERiskProfileCode]
        ? `${RiskProfileObj[riskProfile as ERiskProfileCode]} Risk Tolerance`
        : 'NA'
    const customerDetails = [
        {
            label: 'Name',
            value: customerData?.fullName,
            iconSrc: '/assets/icons/badge.svg',
        },
        {
            label: 'Location',
            iconSrc: '/assets/icons/location_on.svg',
            value: `${permanentAddress?.cityName}, ${permanentAddress?.stateName}`,
        },
        {
            label: 'Age and Gender',
            iconSrc: '/assets/icons/account_circle.svg',
            value: `${userAge}, ${customerData?.gender?.toUpperCase()}`,
        },
        {
            label: 'Marital Status',
            iconSrc: '/assets/icons/nightlife.svg',
            value: 'NA',
        },
        {
            label: 'Risk Profile',
            iconSrc: '/assets/icons/asterisk.svg',
            value: riskToDisplay,
        },
    ]
    return (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                rowGap: 8,
                columnGap: 16,
            }}
        >
            {customerDetails.map((detail, index) => (
                <div
                    key={detail.label}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                    }}
                >
                    <div
                        key={detail.label}
                        style={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 8,
                            alignItems: 'center',
                        }}
                    >
                        <img
                            alt="icon"
                            style={{
                                width: 24,
                                height: 24,
                                objectFit: 'contain',
                            }}
                            src={detail.iconSrc}
                        />
                        <p
                            style={{
                                margin: 0,
                                fontSize: 16,
                                fontWeight: 400,
                            }}
                        >
                            {detail.value}
                        </p>
                    </div>
                    <hr
                        style={{
                            width: '100%',
                            backgroundColor: '#FFFFF',
                            opacity: 0.15,
                        }}
                    />
                </div>
            ))}
        </div>
    )
}

const FNAScore = () => {
    const theme = useTheme()
    const { clientFnaData } = useFnaGoalContext()
    const score = clientFnaData?.custFnaScore ?? 0
    const getColor = () => {
        if (score > 7) return theme.palette.common.lightGreen
        if (score > 4 && score < 7) return theme.palette.error.dark
        return theme.palette.error.main
    }
    const color = getColor()

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexDirection: 'row',
                borderRadius: 12,
                border: `1px solid ${color}`,
                padding: '16px 12px 16px 12px',
                backgroundColor: theme.palette.background.default,
                flexWrap: 'nowrap',
                gap: 16,
            }}
        >
            <p
                style={{
                    display: 'inline',
                    margin: 0,
                    fontSize: 20,
                    fontWeight: 800,
                }}
            >
                Your performance across our financial wellness parameters.
            </p>

            <p
                style={{
                    display: 'inline',
                    margin: 0,
                    fontSize: 18,
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                }}
            >
                <span
                    style={{
                        color,
                        fontSize: 48,
                        fontWeight: 900,
                    }}
                >
                    {score}
                </span>{' '}
                / 10
            </p>
        </div>
    )
}

const FnaReportSummarySection = () => {
    const { customerData } = useCustomerContext()
    const theme = useTheme()
    return (
        <div
            style={{
                height: '360px',
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
                width: '100%',
                backgroundColor: '#0A5F75',
                justifyContent: 'flex-end',
                position: 'relative',
                backgroundImage: 'url(/assets/images/fna-report-files.png)',
                backgroundSize: '268px 312px',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 320px top 30px',
            }}
        >
            <div
                style={{
                    zIndex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '0 20px',
                    background:
                        'linear-gradient(180deg, rgba(0, 0, 0, 0.00) 0%, #000 100%)',
                }}
            >
                <p
                    style={{
                        fontSize: 16,
                        fontWeight: 400,
                        opacity: 0.6,
                        margin: 0,
                    }}
                >
                    Hey, {customerData?.firstName}!
                </p>
                <p
                    style={{
                        fontWeight: 800,
                        fontSize: 24,
                        margin: 0,
                        marginBlockStart: 16,
                        marginBottom: 4,
                    }}
                >
                    We&apos;re delighted to share across your
                </p>
                <p
                    style={{
                        margin: 0,
                        fontSize: 44,
                        fontWeight: 900,
                        color: theme.palette.common.lightThemeBlue,
                    }}
                >
                    Financial Health Report.
                </p>
            </div>
        </div>
    )
}
