import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'
import {
    ICart,
    ICartDetails,
    IFilterOptions,
    IFundDetails,
    IInvestmentOptionsDetails,
} from 'src/utilities'

export interface IMutualFundsContext {
    mandateDetails: {
        bankAccount?: string | undefined
        name: string
        maxLimit: number
        frequency: string
        startDate: Date
        endDate: Date
        paymentMethod: string
        newAccount: {
            bankName: string
            accountNumber: string
            ifscCode: string
            accountHolderName: string
        } | null
    }
    setMandateDetails: React.Dispatch<
        React.SetStateAction<{
            bankAccount?: string | undefined
            name: string
            maxLimit: number
            frequency: string
            startDate: Date
            endDate: Date
            paymentMethod: string
            newAccount: {
                ifscCode: string
                bankName: string
                accountNumber: string
                accountHolderName: string
            } | null
        }>
    >
    showMandateResult: boolean
    setShowMandateResult: React.Dispatch<boolean>
    addToCart: (values: ICartDetails) => void
    mutualFundsCart: ICart[] | undefined
    removeFromCart: (id: number) => void
    activeFundSetupStep: EFundSetupSteps
    setActiveFundSetupStep: (step: EFundSetupSteps) => void
    isFundSetupStatusOpen: boolean
    setIsFundSetupStatusOpen: React.Dispatch<React.SetStateAction<boolean>>
    isMutualFundSetupComplete: boolean
    setIsMutualFundSetupComplete: React.Dispatch<React.SetStateAction<boolean>>
    funds: IFundDetails[]
    setFunds: React.Dispatch<React.SetStateAction<IFundDetails[]>>
    investmentOptionsDetails?: IInvestmentOptionsDetails
    getRecommendedMutualFunds: UseQueryResult<AxiosResponse | null, unknown>
    filterOptions: IFilterOptions
    setFilterOptions: React.Dispatch<React.SetStateAction<IFilterOptions>>
}

export enum EFundSetupSteps {
    accountSetup = 'Investing Account Details',
    nomineeDetails = 'Nominee Details',
    fatcaRegistration = 'FATCA',
    mandateRegistration = 'Mandate Registration',
}
export enum EMinorAccountSetupSteps {
    detailsAndDocs = 'Details and Docs',
    addBankAccount = 'Bank Account Credentials',
}

export const MutualFundsContext = createContext<IMutualFundsContext>({
    mandateDetails: {
        bankAccount: '',
        name: '',
        maxLimit: 0,
        frequency: '',
        startDate: new Date(),
        endDate: new Date(),
        paymentMethod: '',
        newAccount: {
            ifscCode: '',
            bankName: '',
            accountNumber: '',
            accountHolderName: '',
        },
    },
    setMandateDetails: () => {},
    showMandateResult: false,
    setShowMandateResult: () => {},
    addToCart: () => {},
    mutualFundsCart: [] as ICart[],
    removeFromCart: () => {},
    activeFundSetupStep: EFundSetupSteps.fatcaRegistration,
    setActiveFundSetupStep: (step: EFundSetupSteps) => {},
    isFundSetupStatusOpen: false,
    setIsFundSetupStatusOpen: () => {},
    isMutualFundSetupComplete: false,
    setIsMutualFundSetupComplete: () => {},
    funds: [],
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
