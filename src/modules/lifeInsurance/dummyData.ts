import { LabelWithValue } from 'src/utilities'

export const policies = [
    {
        label: 'iTerm Prime',
        key: 'iTerm-prime',
        icon: '/assets/flags/in.svg',
        price: '₹ 6550 / M',
        chips: [
            { label: 'trending', color: 'success' },
            { label: 'Waiver of Premium on disability', color: 'info' },
        ],
        additionalInfo: [
            { label: 'Coverage', value: '₹2CR' },
            { label: 'Cover upto', value: '50 years' },
        ],
        moreInfo: [
            { label: 'Claims Settled', value: '99.3%' },
            { label: 'Premium paying term', value: '10 years' },
            { label: 'Max Tenure limit', value: '85 years' },
        ],
        freeBenefits: [
            {
                label: 'Accidental Death Benefit',
                value: 'Pays you the coverage value in addition to base coverage in case of accidental death.',
                isIncluded: true,
            },
        ],
        paidBenefits: [
            {
                label: 'Tax Benefits',
                value: 'The premiums paid and benefits received are eligible for tax benefits under section 80C and 10 (10D).',
                isIncluded: true,
                price: '₹233 / M',
            },
            {
                label: 'Criticare Plus',
                value: 'If you are diagnosed with a critical illness, lumpsum coverage value will be paid immediately.',
                isIncluded: true,
                price: '₹233 / M',
            },
            {
                label: 'Accidental Death Benefit',
                value: 'Provides financial aid to the life assured in case he/she surfers total and permanent disability caused during an accident.',
                isIncluded: true,
                price: '₹344 / M',
            },
        ],
        coverage: [
            {
                label: 'Death Coverage',
                value: 'Pays you the coverage value in addition to base coverage in case of accidental death.',
                isIncluded: true,
            },
            {
                label: 'Suicidal Cover',
                value: 'Insurer will refund the total premiums paid including extra premiums (exclusive of taxes, cesses & levies as imposed by the Government)',
                isIncluded: false,
            },
        ],
    },
    {
        label: 'Click 2 Protect Super Life',
        key: 'click-2-protect-super-life',
        icon: '/assets/flags/us.svg',
        price: '₹ 16980 / M',
        chips: [
            { label: 'trending', color: 'success' },
            { label: 'Waiver of Premium on disability', color: 'info' },
        ],
        additionalInfo: [
            { label: 'Coverage', value: '₹2CR' },
            { label: 'Cover upto', value: '50 years' },
        ],
        moreInfo: [
            { label: 'Claims Settled', value: '69.3%' },
            { label: 'Premium paying term', value: '10 years' },
            { label: 'Max Tenure limit', value: '95 years' },
        ],
        freeBenefits: [
            {
                label: 'Accidental Death Benefit',
                value: 'Pays you the coverage value in addition to base coverage in case of accidental death.',
                isIncluded: true,
            },
        ],
        paidBenefits: [
            {
                label: 'Tax Benefits',
                value: 'The premiums paid and benefits received are eligible for tax benefits under section 80C and 10 (10D).',
                isIncluded: true,
                price: '₹233 / M',
            },
            {
                label: 'Criticare Plus',
                value: 'If you are diagnosed with a critical illness, lumpsum coverage value will be paid immediately.',
                isIncluded: true,
                price: '₹233 / M',
            },
            {
                label: 'Accidental Death Benefit',
                value: 'Provides financial aid to the life assured in case he/she surfers total and permanent disability caused during an accident.',
                isIncluded: true,
                price: '₹344 / M',
            },
        ],
        coverage: [
            {
                label: 'Death Coverage',
                value: 'Pays you the coverage value in addition to base coverage in case of accidental death.',
                isIncluded: true,
            },
            {
                label: 'Suicidal Cover',
                value: 'Insurer will refund the total premiums paid including extra premiums (exclusive of taxes, cesses & levies as imposed by the Government)',
                isIncluded: false,
            },
        ],
    },
    {
        label: 'Sampurna Suraksha',
        key: 'sampurna-suraksha',
        icon: '/assets/flags/in.svg',
        price: '₹ 980 / M',
        chips: [
            { label: 'trending', color: 'success' },
            { label: 'Waiver of Premium on disability', color: 'info' },
        ],
        additionalInfo: [
            { label: 'Coverage', value: '₹2CR' },
            { label: 'Cover upto', value: '50 years' },
        ],
        moreInfo: [
            { label: 'Claims Settled', value: '99.9%' },
            { label: 'Premium paying term', value: '15 years' },
            { label: 'Max Tenure limit', value: '75 years' },
        ],
        freeBenefits: [
            {
                label: 'Accidental Death Benefit',
                value: 'Pays you the coverage value in addition to base coverage in case of accidental death.',
                isIncluded: true,
            },
        ],
        paidBenefits: [
            {
                label: 'Tax Benefits',
                value: 'The premiums paid and benefits received are eligible for tax benefits under section 80C and 10 (10D).',
                isIncluded: true,
                price: '₹233 / M',
            },
            {
                label: 'Criticare Plus',
                value: 'If you are diagnosed with a critical illness, lumpsum coverage value will be paid immediately.',
                isIncluded: true,
                price: '₹233 / M',
            },
            {
                label: 'Accidental Death Benefit',
                value: 'Provides financial aid to the life assured in case he/she surfers total and permanent disability caused during an accident.',
                isIncluded: true,
                price: '₹344 / M',
            },
        ],
        coverage: [
            {
                label: 'Death Coverage',
                value: 'Pays you the coverage value in addition to base coverage in case of accidental death.',
                isIncluded: true,
            },
            {
                label: 'Suicidal Cover',
                value: 'Insurer will refund the total premiums paid including extra premiums (exclusive of taxes, cesses & levies as imposed by the Government)',
                isIncluded: false,
            },
        ],
    },
]

export const sortOptions = [
    {
        label: 'Recommended',
        value: 'recommended',
    },
    {
        label: 'Premium - Low to High',
        value: 'premium-low-to-high',
    },
    {
        label: 'Premium - High to Low',
        value: 'premium-high-to-low',
    },
    {
        label: 'Claims Settled - High to Low',
        value: 'claims-settled-high-to-low',
    },
    {
        label: 'Max Tenure limit -  High to Low',
        value: 'max-tenure-limit-high-to-low',
    },
]

export const insurerOptions = [
    { label: 'All', value: 'all' },
    { label: 'opt3', value: 'opt2' },
    { label: 'opt3', value: 'opt3' },
    { label: 'opt4', value: 'opt4' },
]

export const lifeCoverValues = [
    { label: '₹50Lac', value: 5000000 },
    { label: '₹1Cr', value: 10000000 },
    { label: '₹1.5Cr', value: 15000000 },
    { label: '₹2Cr', value: 20000000 },
    { label: '₹2.5Cr', value: 25000000 },
]

export const coverageYearsValues = [
    { label: '15 Years', value: '15yr' },
    { label: '30 Years', value: '30yr' },
    { label: '45 Years', value: '45yr' },
    { label: '60 Years', value: '60yr' },
    { label: '75 Years', value: '75yr' },
    { label: '90 Years', value: '90yr' },
]

export const paymentOptions: Array<LabelWithValue<string>> = [
    { label: 'Annually', value: 'annual' },
    { label: 'Semi-Annual', value: 'semi-annual' },
    { label: 'Monthly', value: 'monthly' },
    { label: 'Quarterly', value: 'quarterly' },
]
