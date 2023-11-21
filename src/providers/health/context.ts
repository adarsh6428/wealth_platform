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
    selectedFeatures: string[]
    handleCheckboxChange: (title: string) => void
}

const initialHealthContext: IHealthContext = {
    activeStep: HealthInsuranceSteps.offersList,
    setActiveStep: () => {},
    selectedFeatures: [],
    handleCheckboxChange: () => {},
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)

// for Insurance members
export enum EHealthInsuranceMemberSteps {
    insureMember = 'Member to Insure',
    otherDetails = 'Other Details',
}

export interface IHealthInsuranceMember {
    activeStep: EHealthInsuranceMemberSteps
    setActiveStep: (step: EHealthInsuranceMemberSteps) => void
}

const initialHealthInsuranceMemberSteps: IHealthInsuranceMember = {
    activeStep: EHealthInsuranceMemberSteps.insureMember,
    setActiveStep: () => {},
}

export const HealthInsuranceMemberContext =
    createContext<IHealthInsuranceMember>(initialHealthInsuranceMemberSteps)
export const useHealthInsuranceMemberContext = () =>
    useContext(HealthInsuranceMemberContext)
