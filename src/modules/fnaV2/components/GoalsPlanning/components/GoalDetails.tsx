import { KeyboardArrowDown, MoreVert } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CardActionArea,
    Collapse,
    Divider,
    Grid,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { addYears } from 'date-fns'
import { Fragment, useState } from 'react'
import { useParams } from 'react-router-dom'
import { DoughnutProgress } from 'src/components'
import { LifeStageOptions } from 'src/modules/goalsV2/goals.constants'
import { useCountryContext, useFnaGoalContext } from 'src/providers'
import { IParsedGoal } from 'src/utilities'

export const GoalDetails = () => {
    const [isExpanded, setIsExpanded] = useState(false)
    const { customerId } = useParams()
    const { clientGoalsData, allFna } = useFnaGoalContext()
    console.log(clientGoalsData?.goalsDetails)

    const allGoals = clientGoalsData?.goalsDetails?.filter(
        (goal) => goal.pendingGap > 0 && goal.goalId !== 'RE'
    )

    const partiallyClosedGoals = allGoals?.filter(
        (goal) => goal.percentCompletion > 0
    )
    const goalsToBePlannedFor = allGoals?.filter(
        (goal) => goal.percentCompletion === 0
    )
    const lifeStage = allFna?.input?.formValues?.lifeStage
    const goalOptions = LifeStageOptions.find(
        (option) => option.numericValue === lifeStage
    )?.goalOptions.filter((goal) => goal !== 'RE')

    const score =
        clientGoalsData?.goalsDetails?.filter(
            (goal) => !goal.isSkipped && goal.goalId !== 'RE'
        ).length ?? 0

    return (
        <Stack gap={2}>
            <Stack p={2} pt={0} gap={2}>
                {/* <AspirationsScore
                    score={score}
                    total={goalOptions?.length ?? 0}
                /> */}
                {!!allGoals?.length && (
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Typography variant="h6" fontSize={18}>
                            Yet to start investing..
                        </Typography>
                        <IconButton href={`/${customerId}/goals`}>
                            <Box
                                component="img"
                                src="/assets/icons/border_color.svg"
                            />
                        </IconButton>
                    </Stack>
                )}
                {allGoals?.map((goal) => (
                    <UnplannedGoalCard key={goal.goalId} goal={goal} />
                ))}
            </Stack>
            {!!partiallyClosedGoals?.length && (
                <Stack p={2} gap={1} bgcolor="primary.dark">
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Typography variant="h6">
                            Currently Investing...
                        </Typography>
                        <IconButton onClick={() => setIsExpanded((p) => !p)}>
                            <KeyboardArrowDown
                                sx={{
                                    color: 'info.light',
                                    transform: isExpanded
                                        ? 'rotate(180deg)'
                                        : 'none',
                                    transition: 'transform 0.2s ease-in-out',
                                }}
                            />
                        </IconButton>
                    </Stack>
                    <Collapse in={isExpanded}>
                        <Stack gap={2}>
                            {partiallyClosedGoals?.map((goal) => (
                                <CurrentlyInvestingGoals
                                    key={goal.goalId}
                                    goal={goal}
                                />
                            ))}
                        </Stack>
                    </Collapse>
                </Stack>
            )}
        </Stack>
    )
}

const AspirationsScore = ({
    score,
    total,
}: {
    score: number
    total: number
}) => {
    const getColor = () => {
        if (score > 7) return 'common.lightGreen'
        if (score > 4 && score < 7) return 'primary.light'
        return 'error.main'
    }
    const color = getColor()
    return (
        <Card sx={{ borderRadius: 4, border: 1, borderColor: color, p: 2 }}>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, auto)',
                    gap: 1,
                }}
            >
                <Typography variant="h6" fontSize={18} alignSelf="center">
                    Aspirations Score
                </Typography>
                <Typography variant="body1" align="right">
                    <Typography
                        component="span"
                        sx={{
                            fontSize: 36,
                            fontWeight: 900,
                        }}
                    >
                        {score}
                    </Typography>
                    / {total}
                </Typography>
                <Typography color="common.lightgrey" variant="body2">
                    Great start! A lot more to go.
                </Typography>
            </Box>
        </Card>
    )
}

const UnplannedGoalCard = ({ goal }: { goal: IParsedGoal }) => {
    const { formatCurrency } = useCountryContext()
    const { customerId } = useParams()
    const monthlyInvestment = goal.newInvestmentValue ?? 0
    return (
        <Card
            sx={{
                borderRadius: 4,
            }}
        >
            <CardActionArea
                href={`/${customerId}/recommendations?goalId=${goal.goalId}`}
            >
                <Stack
                    sx={{
                        p: 2,
                        gap: 2,
                    }}
                >
                    <Stack direction="row" justifyContent="space-between">
                        <Stack direction="row" alignItems="center" gap={1.5}>
                            <DoughnutProgress size={40} value={20} />
                            <Typography variant="h6">
                                {goal.goalName}
                            </Typography>
                        </Stack>
                        <IconButton>
                            <Box
                                component="img"
                                src="/assets/icons/arrow_circle_right.svg"
                            />
                        </IconButton>
                    </Stack>
                    <Divider />
                    <Typography variant="caption">
                        <b>NOT STARTED;</b> Tentative investment of{' '}
                        {formatCurrency(monthlyInvestment, {
                            notation: 'compact',
                        })}{' '}
                        / M
                    </Typography>
                </Stack>
            </CardActionArea>
        </Card>
    )
}

const CurrentlyInvestingGoals = ({ goal }: { goal: IParsedGoal }) => {
    const { formatCurrency } = useCountryContext()
    const data = [
        {
            label: 'Current Gap',
            value: goal.pendingGap,
        },
        {
            label: 'Accumulated Funds',
            value: goal.existingFund,
        },
        {
            label: 'Target Closure',
            value: goal.timeToAccomplish,
        },
    ]
    const policies = [
        {
            id: '123',
            fundName: 'Bajaj Allianz Life Invest Protect Goal',
            subtitle1: 'SIP of ₹21,000 / month',
            subtitle2: 'Started on 24th Jan, 23',
        },
        {
            id: '234',
            label: 'Bajaj Allianz High Equity Plan',
            subtitle1: 'Lump sum of ₹1,00,000',
            subtitle2: 'Invested on 16th May, 23',
        },
    ]

    return (
        <Card
            sx={{
                borderRadius: 4,
                p: 2,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
            }}
        >
            <Stack gap={2}>
                <Stack
                    alignItems="center"
                    direction="row"
                    justifyContent="space-between"
                >
                    <Stack alignItems="center" direction="row" gap={1.5}>
                        <DoughnutProgress
                            size={40}
                            value={goal.percentCompletion}
                        />
                        <Stack>
                            <Typography variant="h6">
                                {goal.goalName}
                            </Typography>
                            <Typography variant="body2">
                                <b>{goal.percentCompletion}</b> / 100 % Achieved
                            </Typography>
                        </Stack>
                    </Stack>
                    <IconButton>
                        <MoreVert
                            sx={{
                                color: 'info.light',
                            }}
                        />
                    </IconButton>
                </Stack>
                <Grid container spacing={2}>
                    {data.map(({ label, value }) => (
                        <Grid item xs={6} key={label} direction="column">
                            <Typography
                                mb={1}
                                variant="body2"
                                color="common.lightgrey"
                            >
                                {label}
                            </Typography>
                            <Typography variant="body2" fontWeight={700}>
                                {label !== 'Target Closure'
                                    ? formatCurrency(value, {
                                          notation: 'compact',
                                      })
                                    : addYears(new Date(), value).getFullYear()}
                            </Typography>
                        </Grid>
                    ))}
                </Grid>
            </Stack>

            {policies.map((policy) => (
                <Fragment key={policy.id}>
                    <Divider />
                    <Stack gap={1} alignItems="flex-start">
                        <Typography variant="h6">{policy.fundName}</Typography>
                        <Typography variant="body2" color="common.lightgrey">
                            {policy.subtitle1}
                        </Typography>
                        <Typography variant="body2" color="common.lightgrey">
                            {policy.subtitle2}
                        </Typography>
                        <Button
                            size="small"
                            sx={{ px: 0, fontSize: 14 }}
                            variant="text"
                        >
                            View Policy
                        </Button>
                    </Stack>
                </Fragment>
            ))}
        </Card>
    )
}
