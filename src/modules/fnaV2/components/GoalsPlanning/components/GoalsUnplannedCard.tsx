import { Box, Button, Card, Chip, Stack, Typography } from '@mui/material'
import { useParams } from 'react-router-dom'
import {
    GoalsSchema,
    LifeStageOptions,
} from 'src/modules/goalsV2/goals.constants'
import { useFnaGoalContext } from 'src/providers'

export const GoalsUnplannedCard = () => {
    const { customerId } = useParams()
    const { allFna, selectedGoals, skippedGoals } = useFnaGoalContext()

    const lifeStage = allFna?.input?.formValues?.lifeStage
    const goalOptions = LifeStageOptions.find(
        (option) => option.numericValue === lifeStage
    )?.goalOptions

    return (
        <Card sx={{ borderRadius: 4, mb: 2 }}>
            <Stack p={2} gap={1} alignItems="center">
                <Box
                    component="img"
                    src="/assets/icons/release_alert.svg"
                    alt="release_alert"
                />
                <Typography variant="h5">
                    Goals aren&apos;t planned yet!
                </Typography>
                <Typography variant="body2">
                    At least 2 future goals / aspirations must be planned.
                </Typography>
                <Stack
                    direction="row"
                    justifyContent="center"
                    flexWrap="wrap"
                    gap={1}
                    my={2}
                >
                    {goalOptions?.map((goalId) => {
                        if (
                            (selectedGoals.includes(
                                goalId as keyof typeof GoalsSchema
                            ) &&
                                !skippedGoals.includes(
                                    goalId as keyof typeof GoalsSchema
                                )) ||
                            goalId === 'RE'
                        )
                            return null

                        const goal = GoalsSchema[goalId]
                        return (
                            <Chip
                                variant="filled"
                                key={goalId}
                                label={goal.title}
                                sx={{
                                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                }}
                            />
                        )
                    })}
                </Stack>
                <Button
                    variant="contained"
                    href={`/${customerId}/goals`}
                    fullWidth
                >
                    Plan now
                </Button>
            </Stack>
        </Card>
    )
}
