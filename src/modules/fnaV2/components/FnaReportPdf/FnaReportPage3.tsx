import {
    Box,
    Card,
    CardActionArea,
    Divider,
    Stack,
    Typography,
} from '@mui/material'
import { addYears } from 'date-fns'
import { DoughnutProgress } from 'src/components'
import { useCountryContext, useFnaGoalContext } from 'src/providers'
import { IParsedGoal } from 'src/utilities'
import { ReportFooter } from './ReportFooter'

export const FnaReportPage3 = () => (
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
                backgroundPositionX: 'right',
                backgroundPositionY: 'bottom',
                backgroundRepeat: 'no-repeat',
            }}
        >
            <Stack gap={2} mb={2.5}>
                <Typography variant="h2" fontSize={36} fontWeight={900}>
                    Your plans for the future!
                </Typography>
            </Stack>
            <FutureGoals />
        </Stack>
        <ReportFooter page={3} />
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
            // zIndex: 0,
            backgroundImage: 'url(/assets/images/report-logo.png)',
            backgroundSize: 'contain',
            backgroundPositionX: 'right',
            backgroundRepeat: 'no-repeat',
            bgcolor: '#0A5F75', // only used in pdf design
        }}
    />
)

const FutureGoals = () => {
    const { clientGoalsData } = useFnaGoalContext()

    const allGoals = clientGoalsData?.goalsDetails?.filter(
        (goal) => goal.goalId !== 'RE' && !goal.isSkipped
    )
    return (
        <Stack gap={1.25}>
            {allGoals?.map((goal) => (
                <UnplannedGoalCard key={goal.goalId} goal={goal} />
            ))}
        </Stack>
    )
}
const UnplannedGoalCard = ({ goal }: { goal: IParsedGoal }) => {
    const { formatCurrency } = useCountryContext()

    const monthlyInvestment = goal.newInvestmentValue ?? 0

    const goalData = [
        {
            label: 'Current Savings For This',
            value: formatCurrency(goal.existingFund ?? 0),
        },
        {
            label: 'Total Gap Amount',
            value: formatCurrency(goal.pendingGap ?? 0),
        },
        {
            label: 'Tentative Investment',
            value: `${formatCurrency(monthlyInvestment, {
                notation: 'compact',
            })} / M`,
        },
    ]

    return (
        <Card
            sx={{
                borderRadius: 4,
            }}
        >
            <CardActionArea>
                <Stack
                    sx={{
                        p: 2,
                        gap: 2,
                    }}
                >
                    <Stack direction="row" justifyContent="space-between">
                        <Stack direction="row" alignItems="center" gap={2}>
                            <DoughnutProgress variant="secondary" value={20} />
                            <Stack gap={0.5}>
                                <Typography variant="h5">
                                    {goal.goalName}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{ opacity: 0.5 }}
                                >
                                    Goal Year:{' '}
                                    {addYears(
                                        new Date(),
                                        goal.timeToAccomplish
                                    ).getFullYear()}
                                </Typography>
                            </Stack>
                        </Stack>
                        {/* <Chip/> */}
                    </Stack>
                    <Divider />
                    <Stack direction="row" justifyContent="space-between">
                        {goalData.map(({ label, value }) => (
                            <Stack key={label} gap={0.5}>
                                <Typography
                                    variant="caption"
                                    fontWeight={400}
                                    sx={{ opacity: 0.5 }}
                                >
                                    {label}
                                </Typography>
                                <Typography variant="body2">{value}</Typography>
                            </Stack>
                        ))}
                    </Stack>
                </Stack>
            </CardActionArea>
        </Card>
    )
}
