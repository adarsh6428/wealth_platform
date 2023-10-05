import { Card, CardContent, Container, Grid, Typography } from '@mui/material'
import { useGoalsContext } from 'src/providers'
import NextButton from './NextButton'

interface GoalSelectionProps {
    isDesktop: boolean
    onNextStep: () => void
}
export const GoalSelection: React.FC<GoalSelectionProps> = ({
    isDesktop,
    onNextStep,
}) => {
    const {
        selectedLifeStage,
        selectedGoalValues,
        setSelectedGoalValues,
        selectedOption,
        error,
        setError,
    } = useGoalsContext()

    const lifeStageToGoals: Record<string, string[]> = {
        YS: [
            'CE',
            'DW',
            'DC',
            'DB',
            'DH',
            'RE',
            'DV',
            'SF',
            'CO',
            'BE',
            'SU',
            'CG',
            'SE',
            'CM',
        ],
        JM: [
            'CE',
            'DW',
            'DC',
            'DB',
            'DH',
            'RE',
            'DV',
            'SF',
            'CO',
            'BE',
            'SU',
            'CG',
            'SE',
            'CM',
        ],
        MK: [
            'CE',
            'DW',
            'DC',
            'DB',
            'DH',
            'RE',
            'DV',
            'SF',
            'CO',
            'BE',
            'SU',
            'CG',
            'SE',
            'CM',
        ],
        MG: [
            'CE',
            'DW',
            'DC',
            'DB',
            'DH',
            'RE',
            'DV',
            'SF',
            'CO',
            'BE',
            'SU',
            'CG',
            'SE',
            'CM',
        ],
        EL: [
            'CE',
            'DW',
            'DC',
            'DB',
            'DH',
            'RE',
            'DV',
            'SF',
            'CO',
            'BE',
            'SU',
            'CG',
            'SE',
            'CM',
        ],
    }
    const preSelectedGoals = lifeStageToGoals[selectedOption] || []
    const goalItems = [
        {
            id: 1,
            title: "Children's Education",
            image: '/public/assets/images/Childs_Education_ICON.png',
            value: 'CE',
        },
        {
            id: 2,
            title: 'Destination Wedding',
            image: '/public/assets/images/Destination_Wedding_ICON.png',
            value: 'DW',
        },
        {
            id: 3,
            title: 'Dream Car',
            image: '/public/assets/images/Dream_Car_ICON.png',
            value: 'DC',
        },
        {
            id: 4,
            title: 'Dream Bike',
            image: '/public/assets/images/Dream_Bike_ICON.png',
            value: 'DB',
        },
        {
            id: 5,
            title: 'Dream House',
            image: '/public/assets/images/Dream_House_ICON.png',
            value: 'DH',
        },
        {
            id: 6,
            title: 'Retirement',
            image: '/public/assets/images/Retirement_ICON.png',
            value: 'RE',
        },
        {
            id: 7,
            title: 'Dream Vacation',
            image: '/public/assets/images/Travel_Abroad_ICON.png',
            value: 'DV',
        },
        {
            id: 8,
            title: "Secure Family's Future",
            image: '/public/assets/images/Secure_Family_Futu_ICON.png',
            value: 'SF',
        },
        {
            id: 9,
            title: 'Contingency',
            image: '/public/assets/images/Contengency_ICON.png',
            value: 'CO',
        },
        {
            id: 10,
            title: 'Business Expansion',
            image: '/public/assets/images/BusinessExpansion_ICON.png',
            value: 'BE',
        },
        {
            id: 11,
            title: 'Start Up',
            image: '/public/assets/images/StartUp 1.png',
            value: 'SU',
        },
        {
            id: 12,
            title: 'Custom Goal',
            image: '/public/assets/images/CustomGoal_ICON.png',
            value: 'CG',
        },
        {
            id: 13,
            title: 'Children Marriage',
            image: '/public/assets/images/Destination_Wedding_ICON.png',
            value: 'CM',
        },
        {
            id: 14,
            title: 'Self Education',
            image: '/public/assets/images/Childs_Education_ICON.png',
            value: 'SE',
        },
    ]

    const toggleSelectedGoal = (goalValue: string) => {
        setSelectedGoalValues((prevSelectedGoals) =>
            prevSelectedGoals.includes(goalValue)
                ? prevSelectedGoals.filter((goal) => goal !== goalValue)
                : [...prevSelectedGoals, goalValue]
        )
    }
    const handleSubmit = () => {
        if (selectedGoalValues.length === 0) {
            setError('Please select at least one goal.')
            return
        }
        console.log('Selected Life Stage:', selectedLifeStage)
        console.log('Selected Goals:', selectedGoalValues)
        onNextStep()
    }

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
                    {goalItems
                        .filter((goal) => preSelectedGoals.includes(goal.value))
                        .map((goal) => (
                            <Grid item xs={6} sm={6} key={goal.id}>
                                <Card
                                    sx={{
                                        borderRadius: '18px',
                                        overflow: 'hidden',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        height: '100%',
                                        cursor: 'pointer',
                                        border: selectedGoalValues.includes(
                                            goal.value
                                        )
                                            ? '2px solid #007bff'
                                            : '2px solid transparent',
                                    }}
                                    onClick={() =>
                                        toggleSelectedGoal(goal.value)
                                    }
                                >
                                    <CardContent>
                                        <div
                                            style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                height: '100%',
                                            }}
                                        >
                                            <img
                                                src={goal.image}
                                                alt={goal.title}
                                                style={{
                                                    maxWidth: '100px',
                                                    height: 'auto',
                                                    marginBottom: '8px',
                                                }}
                                            />
                                            <Typography
                                                variant="h6"
                                                align="center"
                                            >
                                                {goal.title}
                                            </Typography>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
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
            <NextButton onButtonClick={handleSubmit} isDesktop={isDesktop} />
        </form>
    )
}
