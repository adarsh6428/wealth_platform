import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseMutationResult } from 'react-query'
import { InputOutputFields, LabelWithValue, ProductMaster } from 'src/utilities'
import { IGenerateBI } from './generateBI.type'
import {
    IDynamicDropdown,
    IFundsTableData,
    IGenericInsuranceField,
    IQuotationDetails,
} from './types'

export enum EInsuranceSteps {
    planDetails = 'Plan Details',
    additionalDetails = 'Additional Details',
}
export interface ILifeInsuranceContext {
    activeStep: EInsuranceSteps
    setActiveStep: (step: EInsuranceSteps) => void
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
    generatedBI?: IGenerateBI
    handleShowSummary: (val: boolean) => void
    showSummary: boolean
    GetPPTList: (id: number) => void
    GetModeOnPPT: () => void
    inputFieldsMaster: InputOutputFields | undefined
    inputStringFromQuotationId?: {
        key: string
        value: string
    }[]
    quotationDetails?: IQuotationDetails
}
export const LifeInsuranceQuotationContext =
    createContext<ILifeInsuranceContext>({
        activeStep: EInsuranceSteps.planDetails,
        setActiveStep: () => {},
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
        handleShowSummary: () => {},
        showSummary: false,
        GetPPTList: () => {},
        GetModeOnPPT: () => {},
        inputFieldsMaster: undefined,
        quotationDetails: undefined,
    })
export const useLifeInsuranceQuotationContext = () =>
    useContext(LifeInsuranceQuotationContext)
