import { createContext, useContext } from 'react'

export enum OnboardingAgentSteps {
    kyc = 'KYC',
    bankAccount = 'Bank Account Details',
}

export interface IOnboardingAgentSteps {
    activeStep: OnboardingAgentSteps
    setActiveStep: (step: OnboardingAgentSteps) => void
}

const initialAgentOnboardingLogin: IOnboardingAgentSteps = {
    activeStep: OnboardingAgentSteps.kyc,
    setActiveStep: () => {},
}

export const OnboardingAgentContext = createContext<IOnboardingAgentSteps>(
    initialAgentOnboardingLogin
)
export const useOnboardingAgentContext = () =>
    useContext(OnboardingAgentContext)
