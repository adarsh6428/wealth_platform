import {
    Box,
    Card,
    Container,
    Divider,
    FormControlLabel,
    Radio,
    RadioGroup,
    Stack,
    Typography,
} from '@mui/material'
import { Fragment, useEffect, useState } from 'react'
import { EGoalSteps, useGoalsContext } from 'src/providers/goalsV2'
import { LifeStageOptions } from '../goals.constants'
import { NextButton } from './NextButton'

export const LifeStage: React.FC = () => {
    const { selectedLifeStage, setSelectedLifeStage, setActiveStep } =
        useGoalsContext()
    const [selectedOption, setSelectedOption] = useState<string | null>(
        selectedLifeStage
    )
    const [error, setError] = useState<string>()

    const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedOption(event.target.value)
    }
    const handleSubmit = () => {
        if (!selectedOption) {
            setError('Please select an option')
            return
        }
        setSelectedLifeStage(selectedOption)
        setActiveStep(EGoalSteps.goalSelection)
    }

    useEffect(() => {
        if (selectedLifeStage) {
            setSelectedOption(selectedLifeStage)
        }
    }, [selectedLifeStage])
    return (
        <form onSubmit={handleSubmit}>
            <Container maxWidth="md">
                <Typography
                    variant="h5"
                    sx={{
                        padding: '16px',
                    }}
                >
                    What Life Stage Are you Currently On?
                </Typography>
                <Card
                    sx={{
                        borderRadius: '24px',
                    }}
                >
                    <Stack p={2}>
                        <RadioGroup
                            sx={{ gap: 1 }}
                            name="lifeStage"
                            value={selectedOption}
                            onChange={handleRadioChange}
                        >
                            {LifeStageOptions.map((option, index) => (
                                <Fragment key={option?.value}>
                                    {index !== 0 ? <Divider /> : null}
                                    <Stack direction="row" gap={1}>
                                        <Box
                                            component="img"
                                            src={option.imageUrl}
                                            alt={option.label}
                                            maxWidth="100px"
                                        />

                                        <FormControlLabel
                                            value={option.value}
                                            control={<Radio color="info" />}
                                            label={option.label}
                                        />
                                    </Stack>
                                </Fragment>
                            ))}
                        </RadioGroup>
                        {error && !selectedOption && (
                            <Typography
                                variant="body2"
                                color="error"
                                textAlign="center"
                            >
                                {error}
                            </Typography>
                        )}
                    </Stack>
                </Card>
                <NextButton onClick={handleSubmit} />
            </Container>
        </form>
    )
}
