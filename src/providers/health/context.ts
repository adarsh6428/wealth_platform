import { createContext, useContext } from 'react'
import { IFeatureList, IHealthApiSetObjectState, Nullable } from 'src/utilities'

export enum EHealthInsuranceMemberSteps {
    insureMember = 'Member to Insure',
    otherDetails = 'Other Details',
}

export interface IHealthContext {
    activeStep: EHealthInsuranceMemberSteps
    setActiveStep: (step: EHealthInsuranceMemberSteps) => void
    selectedFeatures: Nullable<string[]>
    handleFeaturePreferenceChange: (title: string) => void
    apiHealthData: Nullable<IHealthApiSetObjectState>
    setApiHealthData: React.Dispatch<
        React.SetStateAction<Nullable<IHealthApiSetObjectState>>
    >
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
    setHealthFeaturesPreferencesList: React.Dispatch<
        React.SetStateAction<Nullable<IFeatureList[]>>
    >
}

const initialHealthContext: IHealthContext = {
    activeStep: EHealthInsuranceMemberSteps.insureMember,
    setActiveStep: () => {},
    selectedFeatures: null,
    handleFeaturePreferenceChange: () => {},
    apiHealthData: null,
    setApiHealthData: () => {},
    healthFeaturesPreferencesList: null,
    setHealthFeaturesPreferencesList: () => {},
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)
