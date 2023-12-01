import { createContext, useContext } from 'react'
import {
    InputValue,
    LabelWithValue,
    Nullable,
    ProductInputResponse,
} from 'src/utilities'
import {
    IDynamicDropdown,
    IFundsTableData,
    IGenericInsuranceField,
} from './types'

export enum EInsuranceSteps {
    planDetails = 'Plan Details',
    additionalDetails = 'Additional Details',
}
export interface ILifeInsuranceContext {
    activeStep: EInsuranceSteps
    setActiveStep: (step: EInsuranceSteps) => void
    productInputResponse: Nullable<ProductInputResponse>
    masters: Partial<
        Pick<
            InputValue,
            | 'OptionMaster'
            | 'OptionLevel'
            | 'PtPptMasters'
            | 'DynamicKeywordList'
            | 'InputOutputFields'
            | 'Modes'
            | 'Funds'
            | 'Riders'
            | 'RiderDetails'
            | 'FundStrategy'
            | 'ReverseCalcIO'
        > & { InputKeywordDependency: never[] }
    >[]
    policyTermOptions: LabelWithValue<string | number>[]
    premiumPaymentTermOptions: LabelWithValue<string>[]
    modeListOptions: LabelWithValue<number>[]
    dynamicDropdowns: IDynamicDropdown[] | undefined
    dynamicFields: IGenericInsuranceField[]
    fundsTableData: IFundsTableData | undefined
    totalFund: number
    fundStrategyOptions: LabelWithValue<string | number>[]
    reverseCalcFields?: IGenericInsuranceField[]
    sequencedFields: IGenericInsuranceField[]
    riders: LabelWithValue<number>[]
    staticFields: IGenericInsuranceField[]
    setOpenPremiumBreakDialog: React.Dispatch<React.SetStateAction<boolean>>
    openPremiumBreakDialog: boolean
}
export const LifeInsuranceQuotationContext =
    createContext<ILifeInsuranceContext>({
        activeStep: EInsuranceSteps.planDetails,
        setActiveStep: () => {},
        productInputResponse: null,
        masters: [],
        policyTermOptions: [],
        premiumPaymentTermOptions: [],
        modeListOptions: [],
        dynamicDropdowns: undefined,
        dynamicFields: [],
        fundsTableData: undefined,
        totalFund: 0,
        fundStrategyOptions: [],
        sequencedFields: [],
        riders: [],
        staticFields: [],
        setOpenPremiumBreakDialog: () => {},
        openPremiumBreakDialog: false,
    })
export const useLifeInsuranceQuotationContext = () =>
    useContext(LifeInsuranceQuotationContext)
