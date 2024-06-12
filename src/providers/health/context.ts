import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseMutationResult } from 'react-query'
import { IFeatureList, Nullable } from 'src/utilities'

export enum EHealthInsuranceMemberSteps {
    insureMember = 'Member to Insure',
    otherDetails = 'Other Details',
}

export interface ICurrentSelectedProduct {
    productID: number
    suggestionCode: string
}

// TODO: move interface to types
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
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
    setHealthFeaturesPreferencesList: React.Dispatch<
        React.SetStateAction<Nullable<IFeatureList[]>>
    >
    selectedProductData: Nullable<ICurrentSelectedProduct>
    setSelectedProductData: React.Dispatch<
        React.SetStateAction<Nullable<ICurrentSelectedProduct>>
    >
    manualCustomProductDetails: UseMutationResult<
        AxiosResponse,
        unknown,
        IHealthApiSetObjectState,
        unknown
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
    manualCustomProductDetails: {} as UseMutationResult<
        AxiosResponse,
        unknown,
        IHealthApiSetObjectState,
        unknown
    >,
}

export const HealthContext = createContext<IHealthContext>(initialHealthContext)
export const useHealthContext = () => useContext(HealthContext)
