import { Container } from '@mui/material'
import { GoalsStepperForm } from 'src/modules/goalsV2'
import { GoalsHeader } from 'src/modules/goalsV2/components/GoalsHeader'
import { InitiatePlanning } from 'src/modules/goalsV2/components/InitiatePlanning'
import { useGoalsContext } from 'src/providers/goalsV2'

export default function Goals() {
    const { isReadyToInitiate } = useGoalsContext()
    return (
        <>
            <GoalsHeader />
            <Container maxWidth="md" disableGutters>
                {isReadyToInitiate ? (
                    <InitiatePlanning />
                ) : (
                    <GoalsStepperForm />
                )}
            </Container>
        </>
    )
}
