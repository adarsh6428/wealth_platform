import { FormStepper } from 'src/components'
import { OnboardingAgentSteps, useOnboardingAgentContext } from 'src/providers'

export const OnboardingSteps = [
    'KYC',
    'Bank Account Details',
] as OnboardingAgentSteps[]
export const OnboardingStepperForm = () => {
    const { activeStep, setActiveStep } = useOnboardingAgentContext()

    return (
        <FormStepper
            disableNext={activeStep !== OnboardingAgentSteps.bankAccount}
            showControls
            variant="secondary"
            onChange={(step) => setActiveStep(step)}
            steps={OnboardingSteps.map((step) => ({
                label: step,
                value: step,
            }))}
            activeStep={activeStep}
        />
    )
}
