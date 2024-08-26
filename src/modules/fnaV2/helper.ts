import { differenceInYears } from 'date-fns'
import { ICustomerContext } from 'src/providers'
import { IRetirementData, Nullable, TFnaFormSchema } from 'src/utilities'
import { ERiskProfileCode } from './constants'

export interface IFnaAnalysisGroup {
    recommended: number
    current: number
    gap: number
    status: 'deficit' | 'surplus'
}

export const getRecommendedBackupSavings = ({
    monthlySpend,
    incomeStability,
}: {
    monthlySpend: number
    incomeStability: number
}) => {
    const mapIncomeStabilityMultiplier: Record<number, number> = {
        10: 12,
        20: 12,
        30: 9,
        40: 6,
        50: 3,
    }
    return monthlySpend * (mapIncomeStabilityMultiplier[incomeStability] ?? 0)
}

export const getFnaScoreColor = (score: number) => {
    if (score > 7) return 'common.lightGreen'
    if (score > 4) return 'error.dark'
    return 'error.main'
}

const getAgeFNAScore = (dob: string | Date) => {
    const age = differenceInYears(new Date(), new Date(dob))
    switch (true) {
        case age < 30:
            return 50
        case age >= 30 && age < 40:
            return 40
        case age >= 40 && age < 50:
            return 30
        case age >= 50 && age < 60:
            return 20
        case age >= 60:
            return 10
        default:
            return 0
    }
}

const getRiskProfileCode = (score: number) => {
    switch (true) {
        case score >= 80 && score <= 140:
            return ERiskProfileCode.conservative
        case score >= 141 && score <= 200:
            return ERiskProfileCode.moderatelyConservative
        case score >= 201 && score <= 260:
            return ERiskProfileCode.moderate
        case score >= 261 && score <= 320:
            return ERiskProfileCode.moderatelyAggressive
        case score >= 321 && score <= 380:
            return ERiskProfileCode.aggressive
        case score > 380:
            return ERiskProfileCode.aggressive // Ideally this should never happen
        default:
            return ERiskProfileCode.conservative
    }
}

export const getRiskProfileAngle = (riskProfile: ERiskProfileCode) => {
    switch (riskProfile) {
        case ERiskProfileCode.conservative:
            return 0
        case ERiskProfileCode.moderatelyConservative:
            return 45
        case ERiskProfileCode.moderate:
            return 90
        case ERiskProfileCode.moderatelyAggressive:
            return 135
        case ERiskProfileCode.aggressive:
            return 180
        default:
            return 0
    }
}

export const calculateRiskProfile = ({
    customerData,
    values,
}: {
    customerData: ICustomerContext['customerData']
    values: TFnaFormSchema
}) => {
    const dob = customerData?.dob ?? ''
    const ageScore = getAgeFNAScore(dob)
    const {
        dependents,
        monthlyBills,
        monthlyIncome,
        investmentHorizon,
        investingPhilosophy,
        maxPortfolioMoney,
        lifeStage,
        incomeStability,
    } = values
    const emiPercent = (monthlyBills / monthlyIncome) * 100

    const riskProfileScore =
        ageScore +
        dependents +
        emiPercent +
        investmentHorizon +
        investingPhilosophy +
        maxPortfolioMoney +
        lifeStage +
        incomeStability
    const riskProfileName = getRiskProfileCode(riskProfileScore)
    return riskProfileName
}

export const calculateFNA = ({
    customerData,
    values,
    retirementData,
}: {
    customerData: ICustomerContext['customerData']
    values: TFnaFormSchema
    retirementData: Nullable<IRetirementData>
}) => {
    const { pendingLoan } = values
    const monthlyIncome = Number(values.monthlyIncome ?? 0)
    const annualIncome = monthlyIncome * 12
    const savings = Number(values.savings ?? 0)
    const emi = Number(values.monthlyBills ?? 0)
    const emiPercent = (emi / monthlyIncome) * 100
    const monthlySpend =
        Number(values.monthlyBills ?? 0) +
        Number(values.monthlyRent ?? 0) +
        Number(values.investmentPerMonth ?? 0) +
        Number(values.monthlyExpenses ?? 0)
    const incomeStability = Number(values.incomeStability ?? 0)
    // backup savings
    const backupSavingsRecommendation = getRecommendedBackupSavings({
        monthlySpend,
        incomeStability,
    })
    const backupSavingsGap = backupSavingsRecommendation - savings

    const backupSavings: IFnaAnalysisGroup = {
        recommended: backupSavingsRecommendation,
        current: savings,
        gap: backupSavingsGap,
        status: backupSavingsGap > 0 ? 'deficit' : 'surplus',
    }
    // Life Protection
    const lifeProtectionRecommendation =
        annualIncome * 15 + pendingLoan - savings
    const lifeProtectionGap =
        lifeProtectionRecommendation - Number(values.termInsuranceCover ?? 0)
    const lifeProtection: IFnaAnalysisGroup = {
        recommended: lifeProtectionRecommendation,
        current: Number(values.termInsuranceCover ?? 0),
        gap: lifeProtectionGap,
        status: lifeProtectionGap > 0 ? 'deficit' : 'surplus',
    }
    // Medical Emergency Shield
    const medicalRecommendation = annualIncome / 2
    const medicalGap =
        medicalRecommendation - Number(values.healthInsuranceCover ?? 0)
    const medical: IFnaAnalysisGroup = {
        recommended: medicalRecommendation,
        current: Number(values.healthInsuranceCover ?? 0),
        gap: medicalGap,
        status: medicalGap > 0 ? 'deficit' : 'surplus',
    }
    // Retirement Fund
    const retirementRecommendation = Number(
        retirementData?.formValues.corpus ?? 0
    )
    const retirementGap =
        retirementRecommendation -
        Number(retirementData?.formValues?.saved ?? 0)
    const retirement: IFnaAnalysisGroup = {
        recommended: retirementRecommendation,
        current: Number(retirementData?.formValues.saved ?? 0),
        gap: retirementGap,
        status: retirementGap > 0 ? 'deficit' : 'surplus',
    }
    // Risk Profile
    const riskProfile = calculateRiskProfile({ customerData, values })
    return {
        backupSavings,
        lifeProtection,
        medical,
        riskProfile,
        retirement,
    }
}

export const calculateFNAScore = ({
    backupSavings,
    lifeProtection,
    medical,
    retirement,
}: {
    backupSavings: IFnaAnalysisGroup
    lifeProtection: IFnaAnalysisGroup
    medical: IFnaAnalysisGroup
    retirement: IFnaAnalysisGroup
}) => {
    const backupSavingsScore = getGroupFNAScore(backupSavings)
    const lifeProtectionScore = getGroupFNAScore(lifeProtection)
    const medicalScore = getGroupFNAScore(medical)
    const retirementScore = getGroupFNAScore(retirement)
    const goalsScore = 0 // TODO: calculate goals score

    return {
        backupSavingsScore,
        lifeProtectionScore,
        medicalScore,
        retirementScore,
        goalsScore,
        totalScore:
            backupSavingsScore +
            lifeProtectionScore +
            medicalScore +
            retirementScore +
            goalsScore,
    }
}

const getGroupFNAScore = (group: IFnaAnalysisGroup) => {
    switch (true) {
        case group.current <= 0:
            return 0
        case group.status === 'deficit':
            return 1
        case group.status === 'surplus':
            return 2
        default:
            return 0
    }
}
