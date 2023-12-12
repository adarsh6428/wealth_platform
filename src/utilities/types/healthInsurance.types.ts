import { ApiSetObjectState } from 'src/providers'

export interface ProductFeature {
    FeaturesName: string
    FeatureID: string
    SubFeatureID: string
    FeaturePresent: string
    NumInfo: string
    SubFeatureName: string
    ShortDescription: string | null
    LongDescription: string
    Description: string
    TopFeatures: string
    ProductSummary_Class: string
    ProductSummary_Order: string
    DetailPage_Class: string
    DetailPage_Order: string
    RoomCategory: string
}

export interface FinalPremiumTable {
    BASE_PREM: number
    MODAL_PREM_TAX: number
    TAX_MP: number
    BASE_PREM_UW: number
    PT_DISC_AMOUNT: number
    WORKSITE_DISC_AMOUNT: number
    FAMILY_DISC_AMOUNT: number
    MODAL_PREM: number
    EMPLOYEE_DISC_AMOUNT: number
    TOTAL_PEDREDCHARGE: number
    RIDER_PREM_CI: number
    RIDER_PREM_OPD: number
    TOTAL_RIDER_PREM: number
    TOTAL_GCD: number
    TOTAL_ADDONS: number
    TOTAL_DISCOUNT_AMOUNT: number
    TOTAL_OPTIONAL_COVER: number
}

export interface HealthProductCard {
    Status: string
    ProductID: number
    ProductName: string
    CompanyName: string
    AddOns: string[]
    Riders: string[]
    OptionalPackage: string[]
    ProductFeatures: ProductFeature[]
    ErrorMessage: string[]
    SuggestionCode: string
    SuggestionName: string
    PolicyTerm: string
    FinalPremiumTable: FinalPremiumTable[]
}

export interface ProductSuggestionResponse {
    Status: string
    StatusCode: number
    ErrorMessage: string | null
    Card: HealthProductCard[]
}

export interface IFilterHealthValues {
    sumAssured: string
    waitingPeriod: string
    insurer: { label: string; value: string }[]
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
    healthFilterValues: IFilterHealthValues
    setHealthFilterValues: React.Dispatch<
        React.SetStateAction<IFilterHealthValues>
    >
}

export enum HealthInsuranceSteps {
    offersList = 'Health Offers List',
    planDetails = 'Health Plan Details',
    customisePlan = 'Customise Plan',
    premiumBreakup = 'Premium Breakup',
}
