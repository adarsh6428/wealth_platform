import { Card, Container, Divider, Stack, Typography } from '@mui/material'
import { Fragment, useEffect, useState } from 'react'
import { useViewPort } from 'src/hooks'
import { useGoalsContext } from 'src/providers/goalsV2'
import { Risks } from '../risks.constants'
import { NextButton } from './NextButton'
import { RiskComponent } from './RiskComponent'
import { useGoals } from '../hooks'

export const RiskProfile: React.FC = () => {
    const { selectedRiskProfile, setSelectedRiskProfile } = useGoalsContext()
    const { isDesktop } = useViewPort()
    const [selectedRiskOption, setSelectedRiskOption] =
        useState(selectedRiskProfile)
    const [error, setError] = useState<string>()
    const { onGoalsSubmit } = useGoals()

    const handleSubmit = () => {
        if (!selectedRiskOption) {
            setError('Please select at least one Risk')
            return
        }
        setSelectedRiskProfile(selectedRiskOption)

        onGoalsSubmit(selectedRiskOption)
    }
    useEffect(() => {
        if (selectedRiskProfile) {
            setSelectedRiskOption(selectedRiskProfile)
        }
    }, [selectedRiskProfile])
    return (
        <>
            <Typography
                variant="h5"
                sx={{
                    padding: '16px',
                }}
            >
                Select the one answer that resembles most to your philosophy
                towards investing.
            </Typography>
            <Container
                maxWidth="md"
                sx={{ marginBottom: isDesktop ? '' : '85px' }}
            >
                <form onSubmit={handleSubmit}>
                    <Card
                        sx={{
                            borderRadius: '24px',
                        }}
                    >
                        <Stack gap={2} padding={2}>
                            {Risks.map((option, index) => (
                                <Fragment key={option.value}>
                                    {index !== 0 && <Divider />}
                                    <RiskComponent
                                        {...option}
                                        checked={
                                            selectedRiskOption === option.value
                                        }
                                        onChange={() =>
                                            setSelectedRiskOption(option.value)
                                        }
                                    />
                                </Fragment>
                            ))}
                        </Stack>
                    </Card>
                </form>
                {error && (
                    <Typography
                        variant="body2"
                        color="error"
                        sx={{ paddingTop: '5px', paddingLeft: '10px' }}
                    >
                        {error}
                    </Typography>
                )}
                <NextButton onClick={handleSubmit} />
            </Container>
        </>
    )
}
