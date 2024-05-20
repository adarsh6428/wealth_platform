import { createContext, useContext } from 'react'
import { HealthInsuranceSteps, IHealthContext } from 'src/utilities'

export interface ApiSetObjectState {
    APIKey: string
    PolicyDetails: Array<{ key: string; value: string }>
    InsuredDetails: Array<{
        InsuredInputs: Array<{ key: string; value: string }>
    }>
}

const initialHealthContext: IHealthContext = {
    activeStep: HealthInsuranceSteps.offersList,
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
