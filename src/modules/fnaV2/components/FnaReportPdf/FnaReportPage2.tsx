import { Box, Card, Divider, Stack, Typography } from '@mui/material'
import { DoughnutProgress } from 'src/components'
import { useCountryContext, useFnaGoalContext } from 'src/providers'
import { ReportFooter } from './ReportFooter'

export const FnaReportPage2 = () => (
    <Stack
        // height={831}
        // width={588}
        position="relative"
        bgcolor="common.black"
        minHeight={900}
        height="100%"
        width={640}
        sx={{
            aspectRatio: 1 / 1.414,
        }}
        // sx={{
        //     aspectRatio: 588 / 831,
        // }}
    >
        <Header />
        <Stack
            mt="-185px"
            zIndex={100}
            height="100%"
            p={2.5}
            sx={{
                backgroundImage: 'url(/assets/images/report_bg.png)',
                backgroundSize: '391px 65px',
                backgroundPositionX: 'left',
                backgroundPositionY: 'bottom',
                backgroundRepeat: 'no-repeat',
            }}
        >
            <Stack gap={2} mb={2.5}>
                <Typography variant="h2" fontSize={36} fontWeight={900}>
                    The 4 Foundational Goals.
                </Typography>
                <Typography variant="body2">
                    We have expert & data-backed understanding of the{' '}
                    <b>ideal financial conditions for your age </b>. Here&apos;s{' '}
                    <b>how you perform across</b> these 4 parameters.
                </Typography>
            </Stack>
            <FnaFoundationSection />
        </Stack>
        <ReportFooter page={2} />
    </Stack>
)

const Header = () => (
    <Box
        height={185}
        sx={{
            // position: 'absolute',
            // top: 0,
            // left: 0,
            // right: 0,
            zIndex: 0,
            backgroundImage: 'url(/assets/images/report-logo.png)',
            backgroundSize: 'contain',
            backgroundPositionX: 'right',
            backgroundRepeat: 'no-repeat',
            bgcolor: 'common.darkBlue', // only used in pdf design
        }}
    />
)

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
        <Stack flex={1} gap={2}>
            {fnaAnalysis.map((fna, index) => (
                <FinancialAnalysisCard
                    key={fna.title}
                    index={index + 1}
                    {...fna}
                />
            ))}
        </Stack>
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
    const { formatCurrency } = useCountryContext()
    const value = !current ? 0 : Math.trunc((current / ideal) * 100)
    const getColor = () => {
        switch (true) {
            case value < 50:
                return 'error.main'
            case value < 75:
                return 'common.warning'
            case value >= 75:
                return 'success.light'
            default:
                return 'error.main'
        }
    }
    const color = getColor()

    return (
        <Card sx={{ borderRadius: 4 }}>
            <Stack p={2} gap={0.5}>
                <Stack direction="row" gap={2}>
                    <Stack
                        sx={{
                            height: 40,
                            width: 40,
                            bgcolor: color,
                            borderRadius: '50%',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        {index}
                    </Stack>

                    <Stack gap={0.5} flex={1}>
                        <Typography variant="h5">{title}</Typography>
                        <Typography
                            color="common.lightgrey"
                            variant="caption"
                            fontWeight={400}
                        >
                            {subtitle}
                        </Typography>
                        <Stack direction="row" gap={2}>
                            {!!current && (
                                <Stack
                                    gap={0.5}
                                    direction="row"
                                    alignItems="center"
                                >
                                    <Box
                                        sx={{
                                            height: 10,
                                            width: 10,
                                            bgcolor: color,
                                            borderRadius: '50%',
                                        }}
                                    />
                                    <Typography
                                        variant="caption"
                                        fontWeight={400}
                                    >
                                        {value >= 100
                                            ? 'All covered'
                                            : formatCurrency(current, {
                                                  notation: 'compact',
                                              })}
                                    </Typography>
                                </Stack>
                            )}
                            {value < 100 && (
                                <Stack
                                    gap={0.5}
                                    direction="row"
                                    alignItems="center"
                                >
                                    <Box
                                        sx={{
                                            height: 10,
                                            width: 10,
                                            bgcolor: !current
                                                ? color
                                                : 'primary.dark',
                                            borderRadius: '50%',
                                        }}
                                    />
                                    <Typography
                                        variant="caption"
                                        fontWeight={400}
                                    >
                                        {formatCurrency(gap, {
                                            notation: 'compact',
                                        })}{' '}
                                        Gap
                                    </Typography>
                                </Stack>
                            )}
                        </Stack>
                    </Stack>

                    <DoughnutProgress value={value} variant="secondary" />
                </Stack>
                <Divider>
                    <Typography variant="caption" fontWeight={400}>
                        {status}
                    </Typography>
                </Divider>
            </Stack>
        </Card>
    )
}
