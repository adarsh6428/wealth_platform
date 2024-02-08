import {
    Avatar,
    Box,
    Card,
    Chip,
    Divider,
    LinearProgress,
    Stack,
    Typography,
} from '@mui/material'
import { Riskometer } from 'src/components'
import { useAgentContext, useFnaGoalContext } from 'src/providers'
import { AssetAllocation } from '..'
import { RiskProfileObj } from '../../constants'
import { getRiskProfileAngle } from '../../helper'
import { ReportFooter } from './ReportFooter'

export const FnaReportPage4 = () => (
    <Stack
        // height={831}
        width={640}
        minHeight={900}
        height="100%"
        sx={{
            aspectRatio: 1 / 1.414,
        }}
        // position="relative"
        bgcolor="common.black"
    >
        <Header />
        <Stack marginTop="-185px" zIndex={100} height="100%">
            <Stack gap={4} p={2.5}>
                <Typography variant="h2" fontSize={36} fontWeight={900}>
                    A few other important things.
                </Typography>

                <OtherDetails />
                <Divider>
                    <Typography
                        color="info.light"
                        variant="h6"
                        textAlign="center"
                    >
                        THANK YOU FOR CONTACTING WEALTH-RIGHT!
                    </Typography>
                </Divider>
            </Stack>
            <Stack mt="auto">
                <AgentDetails />
                <ReportFooter page={4} />
            </Stack>
        </Stack>
    </Stack>
)
const Header = () => (
    <Box
        minHeight={185}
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
            bgcolor: 'common.darkBlue',
        }}
    />
)

const OtherDetails = () => {
    const { allFna } = useFnaGoalContext()

    if (!allFna?.output) return
    const {
        input,
        output: { riskProfile },
    } = allFna

    const monthlySpend =
        Number(input?.formValues?.monthlyBills ?? 0) +
        Number(input?.formValues?.monthlyRent ?? 0) +
        Number(input?.formValues?.investmentPerMonth ?? 0) +
        Number(input?.formValues?.monthlyExpenses ?? 0)
    const spendPercent =
        (monthlySpend / (input?.formValues?.monthlyIncome ?? 1)) * 100
    const incomeBreakdown = spendPercent > 100 ? 100 : spendPercent
    return (
        <Stack gap={2}>
            <IncomeBreakdown value={incomeBreakdown} />
            <Stack direction="row" gap={2}>
                <Card sx={{ borderRadius: 4, p: 2, flex: 1 }}>
                    <Riskometer
                        mapScoreAngle={getRiskProfileAngle(riskProfile ?? '')}
                    />
                    <Typography mt={1} mx={2} variant="h6" textAlign="center">
                        {RiskProfileObj[riskProfile] ?? ''}.
                    </Typography>
                    <Typography
                        mt={1}
                        mx={2}
                        variant="body2"
                        textAlign="center"
                    >
                        Investment Risk Profile
                    </Typography>
                </Card>
                <AssetAllocation equity={60} debt={40} />
            </Stack>
        </Stack>
    )
}

interface IIncomeBreakdownProps {
    value: number
}

const IncomeBreakdown = ({ value }: IIncomeBreakdownProps) => (
    <Card sx={{ borderRadius: 4 }}>
        <Stack p={2} gap={2}>
            <Stack direction="row" justifyContent="space-between">
                <Typography variant="h6" fontSize={18}>
                    Your Income Breakdown
                </Typography>
                {/* <Chip
                    size="small"
                    sx={{ bgcolor: 'primary.dark' }}
                    label={
                        <Typography variant="caption">
                            Impressively good job here!
                        </Typography>
                    }
                /> */}
            </Stack>
            <LinearProgress
                sx={{ height: 10 }}
                color="info"
                variant="determinate"
                value={value}
            />
            <Stack direction="row" justifyContent="space-between">
                <Stack direction="row" gap={2} alignItems="center" flex={1}>
                    <Box
                        sx={{
                            height: 10,
                            width: 10,
                            bgcolor: 'info.light',
                            borderRadius: '50%',
                        }}
                    />

                    <Typography variant="body2" textTransform="capitalize">
                        Spends ({value}%)
                    </Typography>
                </Stack>
                <Stack direction="row" gap={2} alignItems="center" flex={1}>
                    <Box
                        sx={{
                            height: 10,
                            width: 10,
                            bgcolor: 'primary.main',
                            borderRadius: '50%',
                        }}
                    />

                    <Typography variant="body2" textTransform="capitalize">
                        Savings ({100 - value}%)
                    </Typography>
                </Stack>
            </Stack>
        </Stack>
    </Card>
)

const AgentDetails = () => {
    const { agentDetails } = useAgentContext()
    return (
        <Card>
            <Stack p={2} gap={1.5}>
                <Typography variant="h6" fontSize={18}>
                    ↓ When in financial worries, you know who to reach out to ↓
                </Typography>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                >
                    <Stack gap={2}>
                        <Typography
                            variant="body2"
                            fontWeight={700}
                            color="info.light"
                        >
                            YOUR PERSONAL FINANCIAL ADVISOR
                        </Typography>
                        <Stack direction="row" gap={1.5}>
                            <Avatar sx={{ height: 60, width: 60 }}>A</Avatar>
                            <Stack gap={1}>
                                <Stack direction="row" gap={1.5}>
                                    <Typography variant="h5" fontSize={20}>
                                        {agentDetails?.firstName}{' '}
                                        {agentDetails?.lastName}
                                    </Typography>
                                    <Box
                                        component="img"
                                        src="/assets/icons/new_releases.svg"
                                    />
                                </Stack>
                                <Typography variant="body2" fontWeight={700}>
                                    +91 {agentDetails?.mobileNumber ?? '-'} |{' '}
                                    {agentDetails?.emailId}
                                </Typography>
                            </Stack>
                        </Stack>
                        <Stack direction="row" gap={1} flexWrap="wrap">
                            {[
                                '10 years of experience ',
                                'Amongst the Top 5 highly rated agents',
                                'Solopreneur',
                                'Previously Regional Head at HDFC Sales',
                            ].map((label) => (
                                <Chip
                                    key={label}
                                    sx={{
                                        bgcolor: 'primary.dark',
                                    }}
                                    label={
                                        <Typography
                                            variant="caption"
                                            fontWeight={400}
                                        >
                                            {label}
                                        </Typography>
                                    }
                                />
                            ))}
                        </Stack>
                    </Stack>
                    <Box component="img" src="/assets/images/logo.png" />
                </Stack>
            </Stack>
        </Card>
    )
}
