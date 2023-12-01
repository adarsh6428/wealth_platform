import { LabelWithValue } from 'src/utilities'

export const OffersRecommendationSchema: {
    label: string
    key: string
    options: Array<LabelWithValue<string | number>>
}[] = [
    {
        label: 'Educational Qualification',
        key: 'educational-qualification',
        options: [
            { label: 'Under Graduate', value: 'UGD' },
            { label: 'Graduate', value: 'GD' },
            { label: 'Post Graduate', value: 'PGD' },
        ],
    },
    {
        label: 'Financial Stability',
        key: 'financial-stability',
        options: [
            { label: 'Very Unstable', value: 'VUSB' },
            { label: 'Unstable', value: 'USB' },
            { label: 'Somewhat Stable', value: 'SSB' },
            { label: 'Stable', value: 'SB' },
            { label: 'Very Stable', value: 'VSB' },
        ],
    },
    {
        label: 'Annual Income',
        key: 'annual-income',
        options: [
            { label: 'Up to ₹5L', value: 1 },
            { label: '₹5L to ₹10L', value: 2 },
            { label: '₹10L to ₹15L', value: 3 },
            { label: '₹15L to ₹20L', value: 4 },
            { label: 'Above ₹20L', value: 5 },
        ],
    },
]
