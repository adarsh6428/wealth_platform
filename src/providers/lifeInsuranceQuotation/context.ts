import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseMutationResult } from 'react-query'
import { InputValue, LabelWithValue, ProductMaster } from 'src/utilities'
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
    riderWithFields: {
        id: string
        label: string
        description: string
        fields: IGenericInsuranceField[]
    }[]
    staticFields: IGenericInsuranceField[]
    setOpenPremiumBreakDialog: React.Dispatch<React.SetStateAction<boolean>>
    openPremiumBreakDialog: boolean
    onQuotationFormSubmit: () => void
    postGenerateBI?: UseMutationResult<AxiosResponse, unknown, void>
    generateBIError: string[]
    productMaster?: ProductMaster
}
export const LifeInsuranceQuotationContext =
    createContext<ILifeInsuranceContext>({
        activeStep: EInsuranceSteps.planDetails,
        setActiveStep: () => {},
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
        riderWithFields: [],
        staticFields: [],
        setOpenPremiumBreakDialog: () => {},
        openPremiumBreakDialog: false,
        onQuotationFormSubmit: () => {},
        generateBIError: [],
    })
export const useLifeInsuranceQuotationContext = () =>
    useContext(LifeInsuranceQuotationContext)
