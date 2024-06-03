export interface ProductSuggestionsData {
    status: string
    productID: number
    productName: string
    companyName: string
    addOns: string[]
    riders: string[]
    optionalPackage: string[]
    productFeatures: string | null // To be used on product page
    features: string[]
    errorMessage: string[]
    suggestionCode: string
    suggestionName: string
    policyTerm: string
    sumAssured: string
    finalPremiumTable: FinalPremium[]
}

export interface FinalPremium {
    BASE_PREM: number
    BASE_PREM_UW: number
    EMPLOYEE_DISC_AMOUNT: number
    PT_DISC_AMOUNT: number
    ST_INSTRUCTION_DISC_AMOUNT: number
    MCHI_DISC_AMOUNT: number
    WORKSITE_DISC_AMOUNT: number
    FAMILY_DISC_AMOUNT: number
    TOTAL_BOOSTER: string
    TOTAL_DEDUCTIBLE: string
    TOTAL_NONPAYBLE: string
    TOTAL_PA: string
    TOTAL_OPD: string
    COPAY_WAIVER: string
    TOTAL_WORLDWIDEAC: string
    TOTAL_WELLNESS: string
    RIDER_PREM_CI: number
    MODAL_PREM: number
    TAX_MP: number
    MODAL_PREM_TAX: number
    TOTAL_HEALTHCHECKUP: string
    TOTAL_DISCOUNT_AMOUNT: number
    TOTAL_ADDONS: number
    TOTAL_OPTIONALPACKAGE: number
    RIDER_PREM_IFTC: number
    TOTAL_OPTIONAL_COVER: number
    TOTAL_RIDER_PREM: number
}

export interface IFilterHealthValues {
    sumAssured: string
    sumAssuredInput?: string | undefined
    waitingPeriod: string
    insurer: string[]
}

export interface IFeatureList {
    id: string
    featureCode: string
    featureName: string
    description: string
    sequence: string
}
