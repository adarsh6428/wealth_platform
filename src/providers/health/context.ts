import { createContext, useContext } from 'react'
import { IFeatureList, Nullable, ProductSuggestionsData } from 'src/utilities'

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
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
    setHealthFeaturesPreferencesList: React.Dispatch<
        React.SetStateAction<Nullable<IFeatureList[]>>
    >
    selectedProductData: Nullable<ProductSuggestionsData>
    setSelectedProductData: React.Dispatch<
        React.SetStateAction<Nullable<ProductSuggestionsData>>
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
    healthProductSuggestionList: null,
    setHealthProductSuggestionList: () => {},
    healthFeaturesPreferencesList: null,
    setHealthFeaturesPreferencesList: () => {},
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)
