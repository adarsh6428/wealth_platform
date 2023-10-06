import { createContext, useContext } from 'react'
import { Nullable } from 'src/utilities'

export interface IFNAInfo {
    monthlyIncome: number
    monthlySpend: number
    bankBalAndFD: number
    incomeStablity: string
    annualIncome: number
    pendingLoanRep: number
    lifeCover: number
    healthCover: number
    criticalIllnessCover: number
    accidentalCover: number
    monthlyEMIs: number
    totSavingAndInvestments: number
    spendsOnNeeds: number
    spendsOnWants: number
    EMIPayment: number
    monthlyInsurancrPremium: number
    dateOfBirth: Date
    finDependents: number
    percentageOfEMIAgainstMonthlyIncome: number
    OwedStockLooses: number
    expectedInvestmentHorizon: number
    willToTakeHighRisk: number
    locOfMaxMoneyInPortfolio: number
}
export interface IFNADataContext {
    fnaScoreDetail: { fnaId: string; score: number }[]
    FNAData: Nullable<IFNAInfo>
    setFNAData: React.Dispatch<React.SetStateAction<Nullable<IFNAInfo>>>
    fnaScore: number
    fnaCompletionPercentage: number
    fnaIdMap: Record<string, { fnaId: string; score: number }>
}
export const FNAContext = createContext<IFNADataContext>({
    fnaScoreDetail: [],
    FNAData: null,
    setFNAData: () => {},
    fnaScore: 0,
    fnaCompletionPercentage: 0,
    fnaIdMap: {},
})
export const useFNAContext = () => useContext(FNAContext)
