import { useTheme } from '@mui/material'

export const sortOptions = [
    {
        label: 'Ratings: High to Low',
        value: 'ratings',
    },
    {
        label: 'Returns: High to Low',
        value: 'returns',
    },
]

export const filterSubcategories = [
    {
        label: 'Any',
        value: 'any',
    },
    {
        label: 'Dynamic Asset Allocation Balanced Advantage',
        value: 'dynamicAssetAllocationBalancedAdvantage',
    },
    {
        label: 'Multi Asset Allocation',
        value: 'multiAssetAllocation',
    },
    {
        label: 'Arbitrage',
        value: 'arbitrage',
    },
    {
        label: 'Equity Savings',
        value: 'equitySavings',
    },
    {
        label: 'Conservative Hybrid',
        value: 'conservativeHybrid',
    },
    {
        label: 'Balanced Hybrid',
        value: 'balancedHybrid',
    },
    {
        label: 'Aggressive Hybrid',
        value: 'aggressiveHybrid',
    },
]
export const dummyFunds = [
    {
        mStarID: 'FSUSA09U7V',
        providerCompanyName: 'Nippon Life India Asset Management Ltd',
        fundName: 'New Fund 1 xyz',
        broadCategoryGroup: 'Equity',
        fundLevelCategoryName: 'Large Cap',
        netExpenseRatio: '1.7',
        indianRiskLevel: 'High Risk',
        return1Yr: '6.12345',
        ratingOverall: '4',
    },
    {
        mStarID: 'FSUSA09U7V',
        providerCompanyName: 'Nippon Life India Asset Management Ltd 2',
        fundName: 'New Fund 2',
        broadCategoryGroup: 'Equity',
        fundLevelCategoryName: 'Mid Cap',
        netExpenseRatio: '1.6',
        indianRiskLevel: 'Moderate Risk',
        return1Yr: '5.78901',
        ratingOverall: '3',
    },
    {
        mStarID: 'FSUSA09U7V',
        providerCompanyName: 'Nippon Life India Asset Management Ltd 3',
        fundName: 'New Fund 3',
        broadCategoryGroup: 'Debt',
        fundLevelCategoryName: 'Corporate Bond',
        netExpenseRatio: '1.4',
        indianRiskLevel: 'Low Risk',
        return1Yr: '4.98765',
        ratingOverall: '2',
    },
    {
        mStarID: 'FSUSA09U7V',
        providerCompanyName: 'Nippon Life India Asset Management Ltd 4',
        fundName: 'New Fund 4',
        broadCategoryGroup: 'Debt',
        fundLevelCategoryName: 'Long-Term Bond',
        netExpenseRatio: '1.8',
        indianRiskLevel: 'Very High Risk',
        return1Yr: '6.54321',
        ratingOverall: '5',
    },
    {
        mStarID: 'FSUSA09U7V',
        providerCompanyName: 'Nippon Life India Asset Management Ltd 5',
        fundName: 'New Fund 5',
        broadCategoryGroup: 'Hybrid',
        fundLevelCategoryName: 'Balanced Fund',
        netExpenseRatio: '1.3',
        indianRiskLevel: 'Very Low Risk',
        return1Yr: '4.32198',
        ratingOverall: '1',
    },
    {
        mStarID: 'FSUSA09U7V',
        providerCompanyName: 'Nippon Life India Asset Management Ltd',
        fundName: 'New Fund 6',
        broadCategoryGroup: 'Hybrid',
        fundLevelCategoryName: 'Aggressive Hybrid Fund',
        netExpenseRatio: '1.9',
        indianRiskLevel: 'High Risk',
        return1Yr: '7.65432',
        ratingOverall: '4',
    },
]

export const filterCategories = [
    {
        label: 'Any',
        value: 'any',
    },
    {
        label: 'Debt',
        value: 'debt',
    },
    {
        label: 'Equity',
        value: 'equity',
    },
    {
        label: 'Hybrid',
        value: 'hybrid',
    },
    {
        label: 'Other',
        value: 'other',
    },
    {
        label: 'Solution Oriented',
        value: 'solutionOriented',
    },
]

export const filterRiskOptions = [
    {
        label: 'Any',
        value: 'any',
    },
    {
        label: 'Low',
        value: 'low',
    },
    {
        label: 'Moderately Low',
        value: 'moderatelyLow',
    },
    {
        label: 'Moderate',
        value: 'moderate',
    },
    {
        label: 'Moderately High',
        value: 'moderatelyHigh',
    },
    {
        label: 'High',
        value: 'high',
    },
    {
        label: 'Very High',
        value: 'veryHigh',
    },
]

export const filterRatingOptions = [
    {
        label: 'Any',
        value: 'any',
    },
    {
        label: '1 Star',
        value: '1',
    },
    {
        label: '2 Star',
        value: '2',
    },
    {
        label: '3 Star',
        value: '3',
    },
    {
        label: '4 Star',
        value: '4',
    },
    {
        label: '5 Star',
        value: '5',
    },
]

export const filterAmcOptions = [
    {
        label: 'Any',
        value: 'any',
    },
    {
        label: 'Aditya Birla Sun Life Mutual Fund',
        value: 'adityaBirlaSunLifeMutualFund',
    },
    {
        label: 'Axis Mutual Fund',
        value: 'axisMutualFund',
    },
    {
        label: 'Baroda Mutual Fund',
        value: 'barodaMutualFund',
    },
    {
        label: 'Bandhan Bank Mutual Fund',
        value: 'bandhanBankMutualFund',
    },
    {
        label: 'Bank of India Mutual Fund',
        value: 'bankOfIndiaMutualFund',
    },
]

export const sipDateData = [
    { label: '1st', value: 1 },
    { label: '2nd', value: 2 },
    { label: '3rd', value: 3 },
    { label: '4th', value: 4 },
]
export const sipFrequencyData = [
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' },
    { label: 'Quarterly', value: 'quarterly' },
    { label: 'Yearly', value: 'yearly' },
]
export const sipTenureData = [{ label: 'Until Stopped', value: 0 }]
export const folioData = [
    { label: '12345', value: '12345' },
    { label: '12346', value: '12346' },
    { label: '12347', value: '12347' },
    { label: '12348', value: '12348' },
    { label: '12349', value: '12349' },
    { label: 'New Folio Requested', value: 'New Folio Requested' },
]

export const mandateData = [
    { label: 'M0029384', value: 'M0029384' },
    { label: 'M0029385', value: 'M0029385' },
    { label: 'M0029386', value: 'M0029386' },
    { label: 'M0029387', value: 'M0029387' },
    { label: 'M0029388', value: 'M0029388' },
]
export const goalData = [{ label: 'None(Independent Purchase)', value: 'none' }]

export function DummyFundsData() {
    const theme = useTheme()
    const dummyData = [
        {
            label: 'Mutual Fund 1',
            value: 'mutualfund1',
            successPercentage: 80,
            stars: 4,
            expiryRatio: 0.5,
            yearlyValueAggregate: '10%',
            image: '',
            debt: '+2.00%',
            netAssetValue: 234.56,
            annualisedReturns: '9.5%',
            lineGraphData: {
                labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
                datasets: [
                    {
                        label: 'Line 1',
                        data: [10, 20, 15, 25, 18],
                        borderColor: `${theme.palette.success.main}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                    {
                        label: 'Line 2',
                        data: [10, 10, 18, 22, 12],
                        borderColor: `${theme.palette.common.wants}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                ],
            },
        },
        {
            label: 'Mutual Fund 2',
            value: 'mutualfund2',
            successPercentage: 90,
            stars: 5,
            expiryRatio: 0.2,
            yearlyValueAggregate: '12%',
            image: '',
            debt: '-1.00%',
            netAssetValue: 69.2,
            annualisedReturns: '90.1%',
            lineGraphData: {
                labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
                datasets: [
                    {
                        label: 'Line 1',
                        data: [15, 25, 20, 30, 23],
                        borderColor: `${theme.palette.success.main}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                    {
                        label: 'Line 2',
                        data: [5, 15, 23, 27, 17],
                        borderColor: `${theme.palette.common.wants}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                ],
            },
        },
        {
            label: 'Mutual Fund 3',
            value: 'mutualfund3',
            successPercentage: 70,
            stars: 3,
            expiryRatio: 0.6,
            yearlyValueAggregate: '8%',
            image: '',
            debt: '+1.50%',
            netAssetValue: 123.45,
            annualisedReturns: '7.2%',
            lineGraphData: {
                labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
                datasets: [
                    {
                        label: 'Line 1',
                        data: [5, 15, 10, 20, 13],
                        borderColor: `${theme.palette.success.main}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                    {
                        label: 'Line 2',
                        data: [15, 5, 13, 17, 7],
                        borderColor: `${theme.palette.common.wants}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                ],
            },
        },
        {
            label: 'Mutual Fund 4',
            value: 'mutualfund4',
            successPercentage: 60,
            stars: 2,
            expiryRatio: 0.9,
            yearlyValueAggregate: '6%',
            image: '',
            debt: '-2.00%',
            netAssetValue: 987.65,
            annualisedReturns: '5.6%',
            lineGraphData: {
                labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
                datasets: [
                    {
                        label: 'Line 1',
                        data: [20, 30, 25, 35, 28],
                        borderColor: `${theme.palette.success.main}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                    {
                        label: 'Line 2',
                        data: [10, 20, 28, 32, 22],
                        borderColor: `${theme.palette.common.wants}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                ],
            },
        },
        {
            label: 'Mutual Fund 5',
            value: 'mutualfund5',
            successPercentage: 85,
            stars: 4,
            expiryRatio: 0.4,
            yearlyValueAggregate: '11%',
            image: '',
            debt: '+0.75%',
            netAssetValue: 456.78,
            annualisedReturns: '8.9%',
            lineGraphData: {
                labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
                datasets: [
                    {
                        label: 'Line 1',
                        data: [25, 35, 30, 40, 33],
                        borderColor: `${theme.palette.success.main}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                    {
                        label: 'Line 2',
                        data: [15, 25, 33, 37, 27],
                        borderColor: `${theme.palette.common.wants}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                ],
            },
        },
        {
            label: 'Mutual Fund 6',
            value: 'mutualfund6',
            successPercentage: 75,
            stars: 3,
            expiryRatio: 0.7,
            yearlyValueAggregate: '9%',
            image: '',
            debt: '-1.25%',
            netAssetValue: 789.12,
            annualisedReturns: '6.5%',
            lineGraphData: {
                labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
                datasets: [
                    {
                        label: 'Line 1',
                        data: [30, 40, 35, 45, 38],
                        borderColor: `${theme.palette.success.main}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                    {
                        label: 'Line 2',
                        data: [20, 30, 38, 42, 32],
                        borderColor: `${theme.palette.common.wants}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                ],
            },
        },
        {
            label: 'Mutual Fund 7',
            value: 'mutualfund7',
            successPercentage: 95,
            stars: 5,
            expiryRatio: 0.3,
            yearlyValueAggregate: '13%',
            image: '',
            debt: '+7.50%',
            netAssetValue: 321.09,
            annualisedReturns: '11.2%',
            lineGraphData: {
                labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
                datasets: [
                    {
                        label: 'Line 1',
                        data: [35, 45, 40, 50, 43],
                        borderColor: `${theme.palette.success.main}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                    {
                        label: 'Line 2',
                        data: [25, 35, 43, 47, 37],
                        borderColor: `${theme.palette.common.wants}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                ],
            },
        },
        {
            label: 'Mutual Fund 8',
            value: 'mutualfund8',
            successPercentage: 65,
            stars: 2,
            expiryRatio: 0.8,
            yearlyValueAggregate: '7%',
            image: '',
            debt: '-1.50%',
            netAssetValue: 654.32,
            annualisedReturns: '9.8%',
            lineGraphData: {
                labels: ['Label 1', 'Label 2', 'Label 3', 'Label 4', 'Label 5'],
                datasets: [
                    {
                        label: 'Line 1',
                        data: [40, 50, 45, 55, 48],
                        borderColor: `${theme.palette.success.main}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                    {
                        label: 'Line 2',
                        data: [30, 40, 48, 52, 42],
                        borderColor: `${theme.palette.common.wants}`,
                        borderWidth: 2,
                        fill: false,
                        pointRadius: 0,
                    },
                ],
            },
        },
    ]

    return { dummyData }
}
