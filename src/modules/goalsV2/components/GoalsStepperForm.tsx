import { Box } from '@mui/material'
import { FormStepper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { EGoalSteps, useGoalsContext } from 'src/providers/goalsV2'
import { GoalSelection } from './GoalSelection'
import { GoalsDetail } from './GoalsDetail'
import { LifeStage } from './LifeStage'
import { RiskProfile } from './RiskProfile'

export const goalSteps = [
    'Life Stage',
    'Goal Selection',
    'Goal Details',
    'Risk Profile',
] as EGoalSteps[]

export const GoalsStepperForm = () => {
    const { activeStep, setActiveStep } = useGoalsContext()
    const { isDesktop } = useViewPort()

    return (
        <Box mb={isDesktop ? 0 : 10}>
            <FormStepper
                disableNext
                // disableNext={
                //     activeStep !== EGoalSteps.goalSelection ||
                //     !selectedGoalValues.length
                // }
                showControls
                variant="secondary"
                onChange={(step) => setActiveStep(step)}
                steps={goalSteps.map((step) => ({ label: step, value: step }))}
                activeStep={activeStep}
            />
            {activeStep === EGoalSteps.lifeStage && <LifeStage />}
            {activeStep === EGoalSteps.goalSelection && <GoalSelection />}
            {activeStep === EGoalSteps.goalDetails && <GoalsDetail />}
            {activeStep === EGoalSteps.riskProfile && <RiskProfile />}
        </Box>
    )
}
