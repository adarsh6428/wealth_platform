export const SumAssuredOptions = [
    'Any',
    '5L',
    '10L',
    '15L',
    'Choose Yours (Enter Value)',
]

export const WaitingPeriodOptions = ['Any', '1Y', '2Y', '3Y']

export const diseases = [
    {
        label: 'Diabetes',
        value: 1,
    },
    {
        label: 'Hypertension',
        value: 2,
    },
    {
        label: 'Any Surgery',
        value: 3,
    },
    {
        label: 'Thyriod',
        value: 4,
    },
    {
        label: 'Asthama',
        value: 5,
    },
    {
        label: 'Other Disease',
        value: 6,
    },
    {
        label: 'None of Above',
        value: 7,
    },
]

export const insureGroup = [
    {
        label: 'Children',
        insurerCategory: 'child',
        isActive: false,
        insurerMember: [
            {
                label: 'Son',
                memberType: 'son',
                ageValue: '',
                isActive: false,
            },
            {
                label: 'Daughter',
                memberType: 'daughter',
                ageValue: '',
                isActive: false,
            },
        ],
    },
    {
        label: 'Parents',
        insurerCategory: 'parents',
        isActive: false,
        insurerMember: [
            {
                label: 'Father',
                memberType: 'father',
                ageValue: '',
                isActive: false,
            },
            {
                label: 'Mother',
                memberType: 'mother',
                ageValue: '',
                isActive: false,
            },
        ],
    },
    {
        label: 'Grand Parent',
        insurerCategory: 'grandparent',
        isActive: false,
        insurerMember: [
            {
                label: 'Grand Father',
                memberType: 'gfather',
                ageValue: '',
                isActive: false,
            },
            {
                label: 'Grand Mother',
                value: 'gmother',
                ageValue: '',
                isActive: false,
            },
        ],
    },
    {
        label: 'In-Laws',
        insurerCategory: 'inlaws',
        isActive: false,
        insurerMember: [
            {
                label: 'Father in Law',
                memberType: 'fatherinlaw',
                ageValue: '',
                isActive: false,
            },
            {
                label: 'Mother in Law',
                memberType: 'motherinlaw',
                ageValue: '',
                isActive: false,
            },
        ],
    },
]

export const insureGroupAllowDuplicate: string[] = ['child']
