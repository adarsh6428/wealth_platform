import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'
import {
    ICart,
    ICartDetails,
    IFundDetails,
    IInvestmentOptionsDetails,
} from 'src/utilities'

export interface IMutualFundsContext {
    mandateDetails: {
        bankAccount?: string | undefined
        name: string
        maxLimit: string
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
            maxLimit: string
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
}

export enum EFundSetupSteps {
    fatcaRegistration = 'FATCA',
    mandateRegistration = 'Mandate Registration',
    nomineeDetails = 'Nominee Details',
}

export const MutualFundsContext = createContext<IMutualFundsContext>({
    mandateDetails: {
        bankAccount: '',
        name: '',
        maxLimit: '',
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
})

export const useMutualFundsContext = () => useContext(MutualFundsContext)
