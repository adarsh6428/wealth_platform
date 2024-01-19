import { Stack, Typography } from '@mui/material'
import { useFnaGoalContext } from 'src/providers'
import { GoalDetails, GoalsUnplannedCard } from '.'

export const AnalysisFuturePlanning = () => {
    const { clientGoalsData } = useFnaGoalContext()
    const areGoalsPlanned = !!clientGoalsData?.goalsDetails?.some(
        (goal) => !goal.isSkipped && goal.goalId !== 'RE'
    )
    return (
        <Stack gap={1}>
            <Typography px={2} variant="h4">
                Discretionary Goals
            </Typography>
            {!areGoalsPlanned ? <GoalsUnplannedCard /> : <GoalDetails />}
        </Stack>
    )
}
