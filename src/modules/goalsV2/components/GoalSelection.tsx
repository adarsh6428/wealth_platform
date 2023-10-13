import {
    Card,
    CardActionArea,
    Container,
    Grid,
    Typography,
} from '@mui/material'
import { useCallback, useState } from 'react'
import { useMutation, useQuery } from 'react-query'
import { useViewPort } from 'src/hooks'
import { authAxios, getApiUrl } from 'src/http'
import { EGoalSteps, useGoalsContext } from 'src/providers/goalsV2'
import { GoalsSchema, LifeStageOptions } from '../goals.constants'
import { NextButton } from './NextButton'

export const GoalSelection: React.FC = () => {
    const [data, setData] = useState({})
    const mockApiQuery = useQuery(
        ['mockApi'],
        () => authAxios.get(getApiUrl('mockGetApi', { id: '1' })),
        {
            onSuccess: () => {
                setData({})
            },
            onError: () => {},
        }
    )
    const moackApiMutation = useMutation(
        () =>
            authAxios.post(getApiUrl('mockPostApi'), { id: '1', name: 'test' }),
        {
            onSuccess: () => {
                mockApiQuery.refetch()
            },
            onError: () => {},
        }
    )

    const { isDesktop } = useViewPort()
    const {
        selectedLifeStage,
        selectedGoalValues,
        setSelectedGoalValues,
        setActiveStep,
    } = useGoalsContext()
    const { goalOptions } =
        LifeStageOptions.find((item) => item.value === selectedLifeStage) ?? {}
    const [error, setError] = useState<string>()

    const handleSubmit = () => {
        if (selectedGoalValues.length === 0) {
            setError('Please select at least one goal.')
            return
        }
        setActiveStep(EGoalSteps.goalDetails)
    }
    const toggleSelectedGoal = useCallback(
        (goalValue: keyof typeof GoalsSchema) => {
            if (selectedGoalValues.includes(goalValue)) {
                setSelectedGoalValues(
                    selectedGoalValues.filter((goal) => goal !== goalValue)
                )
                return
            }
            setSelectedGoalValues([...selectedGoalValues, goalValue])
        },
        [selectedGoalValues, setSelectedGoalValues]
    )

    return (
        <form onSubmit={handleSubmit}>
            <Typography variant="h6" sx={{ padding: '16px' }}>
                TAP TO SELECT
            </Typography>
            <Container
                maxWidth="sm"
                sx={{ marginBottom: isDesktop ? '' : '85px' }}
            >
                <Grid container spacing={2}>
                    {goalOptions?.map((id) => {
                        const goalDetail = GoalsSchema[id]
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
                                        border: selectedGoalValues.includes(id)
                                            ? `2px solid ${theme.palette.info.main}}`
                                            : '2px solid transparent',
                                    })}
                                >
                                    <CardActionArea
                                        sx={{
                                            padding: 2,
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            aspectRatio: 1,
                                        }}
                                        onClick={() => toggleSelectedGoal(id)}
                                    >
                                        <img
                                            src={goalDetail.image}
                                            alt={goalDetail.title}
                                            style={{
                                                maxWidth: '100px',
                                                height: 'auto',
                                                marginBottom: '8px',
                                            }}
                                        />
                                        <Typography variant="h6" align="center">
                                            {goalDetail.title}
                                        </Typography>
                                    </CardActionArea>
                                </Card>
                            </Grid>
                        )
                    })}
                </Grid>
                {error && (
                    <Typography
                        variant="body2"
                        color="error"
                        sx={{ paddingTop: '5px' }}
                    >
                        {error}
                    </Typography>
                )}
            </Container>
            <NextButton onClick={handleSubmit} />
        </form>
    )
}
