const INFLATION_RATE = 5 / 100
const STANDARD_INTEREST_RATE = 7 / 100
export const calculateInvestment = ({
    currentSavings = 0,
    goalAmount,
    yearsOfInvestment,
}: {
    currentSavings?: number
    goalAmount: number
    yearsOfInvestment: number
}) => {
    const targetAmount = goalAmount - currentSavings
    const inflationRate = (1 + INFLATION_RATE) ** yearsOfInvestment
    const interestRate = (1 + STANDARD_INTEREST_RATE) ** yearsOfInvestment
    const totalAmountWithInflation = Math.round(targetAmount * inflationRate)
    const monthlyInvestment = Math.round(
        totalAmountWithInflation / interestRate / 12
    )
    return {
        targetAmount,
        totalAmountWithInflation,
        monthlyInvestment,
        yearsOfInvestment,
        currentSavings,
        goalAmount,
    }
}
