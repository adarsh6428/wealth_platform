import { createContext, useContext } from 'react'
import { Nullable, ProductSuggestionsData } from 'src/utilities'

export enum EHealthInsuranceMemberSteps {
    insureMember = 'Member to Insure',
    otherDetails = 'Other Details',
}

export interface IHealthApiSetObjectState {
    APIKey: string
    PolicyDetails: { key: string; value: string }[]
    InsuredDetails: {
        InsuredInputs: { key: string; value: string }[]
    }[]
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
    healthProductSuggestionList: Nullable<ProductSuggestionsData[]>
    setHealthProductSuggestionList: React.Dispatch<
        React.SetStateAction<Nullable<ProductSuggestionsData[]>>
    >
    healthFeaturesPreferencesList: string
    setHealthFeaturesPreferencesList: React.Dispatch<
        React.SetStateAction<string>
    >
}

const initialHealthContext: IHealthContext = {
    activeStep: EHealthInsuranceMemberSteps.insureMember,
    setActiveStep: () => {},
    selectedFeatures: [],
    handleFeaturePreferenceChange: () => {},
    apiHealthData: null,
    setApiHealthData: () => {},
    healthProductSuggestionList: null,
    setHealthProductSuggestionList: () => {},
    healthFeaturesPreferencesList: '',
    setHealthFeaturesPreferencesList: () => {},
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)
