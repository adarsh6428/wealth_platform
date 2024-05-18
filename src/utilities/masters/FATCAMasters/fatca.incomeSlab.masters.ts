// update getDefaultIncomeSlab function if we change income slab masters
export const incomeSlabMasters = [
    { label: 'Below 1 Lakh', value: '31' },
    { label: '> 1 <= 5 Lacs', value: '32' },
    { label: '> 5 <= 10 Lacs', value: '33' },
    { label: '> 10 <= 25 Lacs', value: '34' },
    { label: '> 25 Lacs <= 1 Crore', value: '35' },
    { label: 'Above 1 Crore', value: '36' },
]

export const FnaMonthlyIncomeMaster = [
    {
        label: 'Up to ₹25k',
        value: 12500,
    },
    {
        label: '₹25k to ₹50K',
        value: 37500,
    },
    {
        label: '₹50K to ₹1L',
        value: 75000,
    },
    {
        label: '₹1L to ₹2L',
        value: 150000,
    },
    {
        label: 'Above ₹2L',
        value: 300000,
    },
]

export const getDefaultIncomeSlab = (monthlyIncome: number) => {
    if (!monthlyIncome) return null
    const annualIncome = monthlyIncome * 12
    switch (true) {
        case annualIncome <= 100000:
            return incomeSlabMasters[1].value
        case annualIncome <= 500000:
            return incomeSlabMasters[2].value
        case annualIncome <= 1000000:
            return incomeSlabMasters[3].value
        case annualIncome <= 2500000:
            return incomeSlabMasters[4].value
        case annualIncome <= 10000000:
            return incomeSlabMasters[5].value
        case annualIncome > 10000000:
            return incomeSlabMasters[6].value
        default:
            return null
    }
}
