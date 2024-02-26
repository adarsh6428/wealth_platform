import { Close } from '@mui/icons-material'
import {
    Box,
    Card,
    CardActionArea,
    Container,
    Divider,
    Grid,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useCallback } from 'react'
import { toast } from 'react-toastify'
import { useViewPort } from 'src/hooks'
import { NextButton } from 'src/modules/goalsV2/components/NextButton'
import {
    GoalsSchema,
    LifeStageOptions,
} from 'src/modules/goalsV2/goals.constants'
import { useFnaGoalContext } from 'src/providers'

interface GoalSelectionProps {
    onClose: () => void
}

export const GoalSelection: React.FC<GoalSelectionProps> = ({ onClose }) => {
    const { isDesktop } = useViewPort()
    const {
        skippedGoals,
        selectedGoals,
        clientGoalsData,
        setSelectedGoals,
        setSkippedGoals,
        onGoalsSubmit,
        handleDeleteGoals,
        selectedLifeStage,
    } = useFnaGoalContext()

    const { goalOptions } =
        LifeStageOptions.find((item) => item.value === selectedLifeStage) ?? {}

    const handleSubmit = async () => {
        if (selectedGoals.length === 0) {
            toast('Please select at least one goal.')
        }

        const skipped = selectedGoals.filter(
            (goal) =>
                !clientGoalsData?.goalsDetails?.some(
                    (item) => item.goalId === goal
                )
        )
        const newSkippedGoals = [...new Set([...skippedGoals, ...skipped])]
        setSkippedGoals(newSkippedGoals) // can remove this line as it is set again after refetch
        await handleDeleteGoals()
        onGoalsSubmit(newSkippedGoals)
        onClose()
    }

    const toggleSelectedGoal = useCallback(
        (goalValue: keyof typeof GoalsSchema) => {
            if (selectedGoals.includes(goalValue)) {
                setSelectedGoals(
                    selectedGoals.filter((goal) => goal !== goalValue)
                )
                return
            }
            setSelectedGoals([...selectedGoals, goalValue])
        },
        [selectedGoals, setSelectedGoals]
    )

    const selectedGoalsCount =
        selectedGoals?.filter((goalId) => goalId !== 'RE')?.length ?? 0

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <Container
                maxWidth="sm"
                sx={{ marginBottom: isDesktop ? '' : '85px' }}
            >
                <Stack mt={2} gap={2}>
                    <Stack direction="row" justifyContent="space-between">
                        <Typography variant="h4">Add More Goals</Typography>
                        <IconButton onClick={onClose}>
                            <Close sx={{ color: 'info.main' }} />
                        </IconButton>
                    </Stack>
                    <Typography variant="caption" fontWeight="bold">
                        TAP TO SELECT
                    </Typography>
                    <Divider>
                        <Typography variant="h6">Essential Goals</Typography>
                    </Divider>
                    <Grid container spacing={2}>
                        {goalOptions?.map((id) => {
                            const goalDetail = GoalsSchema[id]
                            if (id === 'RE') return
                            return (
                                <Grid item xs={6} sm={6} key={id}>
                                    <Card
                                        sx={(theme) => ({
                                            borderRadius: '18px',
                                            overflow: 'hidden',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            height: '100%',
                                            cursor: 'pointer',
                                            border: selectedGoals.includes(id)
                                                ? `2px solid ${theme.palette.info.main}}`
                                                : '2px solid transparent',
                                        })}
                                    >
                                        <CardActionArea
                                            sx={{
                                                height: '100%',
                                                padding: 2,
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'space-between',
                                                justifyContent: 'flex-start',

                                                gap: 1,
                                            }}
                                            onClick={() =>
                                                toggleSelectedGoal(id)
                                            }
                                        >
                                            <Stack
                                                width="100%"
                                                bgcolor="primary.dark"
                                                borderRadius={4}
                                                py={1}
                                                alignItems="center"
                                            >
                                                <Box
                                                    component="img"
                                                    src={goalDetail.image}
                                                    alt={goalDetail.title}
                                                    sx={{
                                                        aspectRatio: 138 / 60,
                                                        height: 56,
                                                        objectFit: 'contain',
                                                        objectPosition:
                                                            'center',
                                                    }}
                                                />
                                            </Stack>
                                            <Stack
                                                flex={1}
                                                justifyContent="center"
                                            >
                                                <Typography variant="h6">
                                                    {goalDetail.title}
                                                </Typography>
                                            </Stack>
                                        </CardActionArea>
                                    </Card>
                                </Grid>
                            )
                        })}
                    </Grid>
                </Stack>
            </Container>
            <NextButton
                btnText={`Add Selected Goals (${selectedGoalsCount})`}
                onClick={handleSubmit}
            />
        </Box>
    )
}
