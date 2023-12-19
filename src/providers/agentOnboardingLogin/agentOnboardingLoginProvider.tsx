import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { OnboardingAgentContext, OnboardingAgentSteps } from '.'

export const AgentOnboardingProvider: React.FC = () => {
    const [activeStep, setActiveStep] = useState<OnboardingAgentSteps>(
        OnboardingAgentSteps.kyc
    )

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep,
        }),
        [activeStep]
    )

    return (
        <OnboardingAgentContext.Provider value={value}>
            <Outlet />
        </OnboardingAgentContext.Provider>
    )
}
