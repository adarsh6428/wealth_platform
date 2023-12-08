import { createContext, useContext } from 'react'

export enum HealthInsuranceSteps {
    offersList = 'Health Offers List',
    planDetails = 'Health Plan Details',
    customisePlan = 'Customise Plan',
    premiumBreakup = 'Premium Breakup',
}

export interface ApiSetObjectState {
    APIKey: string
    PolicyDetails: Array<{ key: string; value: string }>
    InsuredDetails: Array<{
        InsuredInputs: Array<{ key: string; value: string }>
    }>
}

export interface IHealthContext {
    activeStep: HealthInsuranceSteps
    setActiveStep: (step: HealthInsuranceSteps) => void
    selectedFeatures: string[]
    handleCheckboxChange: (title: string) => void
    healthCoverageSelection: string
    setHealthCoverageSelection: (selection: string) => void
    apiHeaderData: object
    setApiHeaderData: React.Dispatch<React.SetStateAction<ApiSetObjectState>>
}

const initialHealthContext: IHealthContext = {
    activeStep: HealthInsuranceSteps.offersList,
    setActiveStep: () => {},
    selectedFeatures: [],
    handleCheckboxChange: () => {},
    healthCoverageSelection: '',
    setHealthCoverageSelection: () => {},
    apiHeaderData: {},
    setApiHeaderData: () => {},
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)
