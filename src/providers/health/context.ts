import { createContext, useContext } from 'react'

export enum HealthInsuranceSteps {
    offersList = 'Health Offers List',
    planDetails = 'Health Plan Details',
    customisePlan = 'Customise Plan',
    premiumBreakup = 'Premium Breakup',
}

export interface IHealthContext {
    activeStep: HealthInsuranceSteps
    setActiveStep: (step: HealthInsuranceSteps) => void
}

const initialHealthContext: IHealthContext = {
    activeStep: HealthInsuranceSteps.offersList,
    setActiveStep: () => {},
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)
