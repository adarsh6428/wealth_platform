import { createContext, useContext } from 'react'
import { IFilterHealthValues } from 'src/utilities'

export enum EHealthInsuranceMemberSteps {
    insureMember = 'Member to Insure',
    otherDetails = 'Other Details',
}

export interface ApiSetObjectState {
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
    apiHeaderData: object
    setApiHeaderData: React.Dispatch<React.SetStateAction<ApiSetObjectState>>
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
    apiHeaderData: {},
    setApiHeaderData: () => {},
    healthFilterValues: {
        sumAssured: 'Any',
        waitingPeriod: 'Any',
        insurer: ['Any'],
    },
    setHealthFilterValues: () => {},
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)
