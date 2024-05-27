import { createContext, useContext } from 'react'
import { IFilterHealthValues } from 'src/utilities'

export enum EHealthInsuranceMemberSteps {
    insureMember = 'Member to Insure',
    otherDetails = 'Other Details',
}

export interface IHealthApiSetObjectState {
    APIKey: string
    PolicyDetails: Array<{ key: string; value: string }>
    InsuredDetails: Array<{
        InsuredInputs: Array<{ key: string; value: string }>
    }>
}

export interface IHealthContext {
    activeStep: EHealthInsuranceMemberSteps
    setActiveStep: (step: EHealthInsuranceMemberSteps) => void
    selectedFeatures: string[]
    handleCheckboxChange: (title: string) => void
    apiHealthData: object
    setApiHealthData: React.Dispatch<
        React.SetStateAction<IHealthApiSetObjectState>
    >
    healthFilterValues: IFilterHealthValues
    setHealthFilterValues: React.Dispatch<
        React.SetStateAction<IFilterHealthValues>
    >
}

const initialHealthContext: IHealthContext = {
    activeStep: EHealthInsuranceMemberSteps.insureMember,
    setActiveStep: () => {},
    selectedFeatures: [],
    handleCheckboxChange: () => {},
    apiHealthData: {},
    setApiHealthData: () => {},
    healthFilterValues: {
        sumAssured: 'Any',
        waitingPeriod: 'Any',
        insurer: ['Any'],
    },
    setHealthFilterValues: () => {},
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)
