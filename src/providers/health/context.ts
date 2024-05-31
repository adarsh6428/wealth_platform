import { createContext, useContext } from 'react'
import {
    IFilterHealthValues,
    Nullable,
    ProductSuggestionsData,
} from 'src/utilities'
import { healthInitialApiObject } from './healthApiObject'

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
    handleFeaturePreferenceChange: (title: string) => void
    apiHealthData: IHealthApiSetObjectState
    setApiHealthData: React.Dispatch<
        React.SetStateAction<IHealthApiSetObjectState>
    >
    healthFilterValues: IFilterHealthValues
    setHealthFilterValues: React.Dispatch<
        React.SetStateAction<IFilterHealthValues>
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
    apiHealthData: healthInitialApiObject,
    setApiHealthData: () => {},
    healthFilterValues: {
        sumAssured: 'Any',
        waitingPeriod: 'Any',
        insurer: ['Any'],
    },
    setHealthFilterValues: () => {},
    healthProductSuggestionList: null,
    setHealthProductSuggestionList: () => {},
    healthFeaturesPreferencesList: '',
    setHealthFeaturesPreferencesList: () => {},
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)
