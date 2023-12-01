import { createContext, useContext } from 'react'

export enum ELifeInsuranceSteps {
    personalInfo = 'Personal Information',
    healthInfo = 'Health Information',
    document = 'Document',
}

export interface ILifeInsurance {
    activeStep: ELifeInsuranceSteps
    setActiveStep: (step: ELifeInsuranceSteps) => void
}

const initLifeInsuranceSteps: ILifeInsurance = {
    activeStep: ELifeInsuranceSteps.document,
    setActiveStep: () => {},
}

export const LifeInsuranceContext = createContext<ILifeInsurance>(
    initLifeInsuranceSteps
)
export const useLifeInsuranceContext = () => useContext(LifeInsuranceContext)
