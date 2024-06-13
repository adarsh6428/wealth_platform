import { createContext, useContext } from 'react'
import {
    ICurrentSelectedProduct,
    IFeatureList,
    IHealthApiSetObjectState,
    Nullable,
} from 'src/utilities'

export enum EHealthInsuranceMemberSteps {
    insureMember = 'Member to Insure',
    otherDetails = 'Other Details',
}

export interface IHealthContext {
    activeStep: EHealthInsuranceMemberSteps
    setActiveStep: (step: EHealthInsuranceMemberSteps) => void
    selectedFeatures: string[]
    handleFeaturePreferenceChange: (title: string) => void
    apiHealthData: Nullable<IHealthApiSetObjectState>
    setApiHealthData: React.Dispatch<
        React.SetStateAction<Nullable<IHealthApiSetObjectState>>
    >
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
    setHealthFeaturesPreferencesList: React.Dispatch<
        React.SetStateAction<Nullable<IFeatureList[]>>
    >
    selectedProductData: Nullable<ICurrentSelectedProduct>
    setSelectedProductData: React.Dispatch<
        React.SetStateAction<Nullable<ICurrentSelectedProduct>>
    >
}

const initialHealthContext: IHealthContext = {
    activeStep: EHealthInsuranceMemberSteps.insureMember,
    setActiveStep: () => {},
    selectedFeatures: [],
    handleFeaturePreferenceChange: () => {},
    apiHealthData: null,
    setApiHealthData: () => {},
    selectedProductData: null,
    setSelectedProductData: () => {},
    healthFeaturesPreferencesList: null,
    setHealthFeaturesPreferencesList: () => {},
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)
