import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'
import {
    ICart,
    ICartDetails,
    IFilterOptions,
    IFundDetails,
    IInvestmentOptionsDetails,
    ISendOTP,
    IUnselectCart,
    IVerifyOTP,
} from 'src/utilities'
import { TMandateFormSchema } from '.'

export interface IMutualFundsContext {
    mandateDetails: TMandateFormSchema
    setMandateDetails: React.Dispatch<
        React.SetStateAction<{
            bankAccount: string
            name: string
            maxLimit: number
            startDate: Date
            endDate: Date
            paymentMethod: string
            newAccount: {
                ifscCode: string
                bankName: string
                accountNumber: string
                accHolderName: string
            } | null
        }>
    >
    showMandateResult: boolean
    setShowMandateResult: React.Dispatch<boolean>
    addToCart: (values: ICartDetails, successCallback?: () => void) => void
    mutualFundsCart: ICart[] | undefined
    MFCartResponse: ICart[] | undefined
    // MFCartResponse: IMFResp | undefined
    removeFromCart: (id: number) => void
    selectMFCartForAuth: (cartId: number) => void
    unSelectMFCartForAuth: (values: IUnselectCart) => void
    sendAuthLink: () => void
    getMutualFundCartDetailsForAuth: () => void
    sendOtpCustomerAuth: (values: ISendOTP) => void
    verifyOtpCustomerAuth: (values: IVerifyOTP) => void
    activeFundSetupStep: EFundSetupSteps
    setActiveFundSetupStep: (step: EFundSetupSteps) => void
    isFundSetupStatusOpen: boolean
    setIsFundSetupStatusOpen: React.Dispatch<React.SetStateAction<boolean>>
    isMutualFundSetupComplete: boolean
    setIsMutualFundSetupComplete: React.Dispatch<React.SetStateAction<boolean>>
    funds: IFundDetails[]
    sendOTPAPIResponse?: ISendOTP
    verifyOTPAPIResponse?: IVerifyOTP
    setFunds: React.Dispatch<React.SetStateAction<IFundDetails[]>>
    investmentOptionsDetails?: IInvestmentOptionsDetails
    getRecommendedMutualFunds: UseQueryResult<AxiosResponse | null, unknown>
    filterOptions: IFilterOptions
    setFilterOptions: React.Dispatch<React.SetStateAction<IFilterOptions>>
}

export enum EFundSetupSteps {
    accountSetup = 'Investing Account Details',
    nomineeDetails = 'Nominee Details',
    mandateRegistration = 'Mandate Registration',
    fatcaRegistration = 'FATCA',
}
export enum EMinorAccountSetupSteps {
    detailsAndDocs = 'Details and Docs',
    addBankAccount = 'Bank Account Credentials',
}

export const MutualFundsContext = createContext<IMutualFundsContext>({
    mandateDetails: {} as TMandateFormSchema,
    setMandateDetails: () => {},
    showMandateResult: false,
    setShowMandateResult: () => {},
    addToCart: () => {},
    mutualFundsCart: [] as ICart[],
    MFCartResponse: [] as ICart[],
    // MFCartResponse: [] as IMFResp,
    removeFromCart: () => {},
    selectMFCartForAuth: () => {},
    unSelectMFCartForAuth: () => {},
    sendAuthLink: () => {},
    getMutualFundCartDetailsForAuth: () => {},
    sendOtpCustomerAuth: () => {},
    verifyOtpCustomerAuth: () => {},
    activeFundSetupStep: EFundSetupSteps.fatcaRegistration,
    setActiveFundSetupStep: (step: EFundSetupSteps) => {},
    isFundSetupStatusOpen: false,
    setIsFundSetupStatusOpen: () => {},
    isMutualFundSetupComplete: false,
    setIsMutualFundSetupComplete: () => {},
    funds: [],
    sendOTPAPIResponse: {},
    verifyOTPAPIResponse: {},
    setFunds: () => {},
    investmentOptionsDetails: {} as IInvestmentOptionsDetails,
    getRecommendedMutualFunds: {} as UseQueryResult<
        AxiosResponse | null,
        unknown
    >,
    filterOptions: {} as IFilterOptions,
    setFilterOptions: () => {},
})

export const useMutualFundsContext = () => useContext(MutualFundsContext)
