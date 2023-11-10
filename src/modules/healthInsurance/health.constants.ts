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

export const HealthOffers = [
    {
        id: 1,
        name: 'Family Health Protector',
        feat: [
            {
                id: 1,
                text: 'Single Private A/C Room',
            },
            {
                id: 2,
                text: '10% Co-Pay',
            },
            {
                id: 3,
                text: '3Y Waiting Period',
            },
            {
                id: 4,
                text: '25% No Claim Bonus',
            },
        ],
        sumAssured: '5L',
        payInfo: ['6550', '12400'],
        variant: 'blue',
    },
    {
        id: 2,
        name: 'Flexi Health Floater',
        feat: [
            {
                id: 1,
                text: 'Standard Single Private A/C Room',
            },
            {
                id: 2,
                text: 'No Co-Pay',
            },
            {
                id: 3,
                text: '1Y Waiting Period',
            },
            {
                id: 4,
                text: '10% No Claim Bonus',
            },
        ],
        sumAssured: '5L',
        payInfo: ['5493', '12400'],
        variant: 'green',
    },
    {
        id: 3,
        name: 'Healthy Connect E-Connect',
        feat: [
            {
                id: 1,
                text: 'No Room Limit',
            },
            {
                id: 2,
                text: 'No Co-Pay',
            },
            {
                id: 3,
                text: '3Y Waiting Period',
            },
            {
                id: 4,
                text: '100% No Claim Bonus',
            },
        ],
        sumAssured: '10L',
        payInfo: ['2394', '12400'],
        variant: 'green',
    },
    {
        id: 4,
        name: 'Lifeline Supreme',
        feat: [
            {
                id: 1,
                text: 'Room Rent Upto 1% of SI',
            },
            {
                id: 2,
                text: 'No Co-Pay',
            },
            {
                id: 3,
                text: '3Y Waiting Period',
            },
            {
                id: 4,
                text: '25% No Claim Bonus',
            },
        ],
        sumAssured: '7L',
        payInfo: ['8489', '12400'],
        variant: 'blue',
    },
    {
        id: 5,
        name: 'National  Medi-claim Plus',
        feat: [
            {
                id: 1,
                text: 'No Room Limit',
            },
            {
                id: 2,
                text: 'No Co-Pay',
            },
            {
                id: 3,
                text: '3Y Waiting Period',
            },
            {
                id: 4,
                text: '25% No Claim Bonus',
            },
        ],
        sumAssured: '8L',
        payInfo: ['3293', '12400'],
        variant: 'blue',
    },
    {
        id: 6,
        name: 'Family Health Protector',
        feat: [
            {
                id: 1,
                text: 'Single Private A/C Room',
            },
            {
                id: 2,
                text: '10% Co-Pay',
            },
            {
                id: 3,
                text: '3Y Waiting Period',
            },
            {
                id: 4,
                text: '25% No Claim Bonus',
            },
        ],
        sumAssured: '5L',
        payInfo: ['6550', '12400'],
        variant: 'blue',
    },
    {
        id: 7,
        name: 'Flexi Health Floater',
        feat: [
            {
                id: 1,
                text: 'Standard Single Private A/C Room',
            },
            {
                id: 2,
                text: 'No Co-Pay',
            },
            {
                id: 3,
                text: '1Y Waiting Period',
            },
            {
                id: 4,
                text: '10% No Claim Bonus',
            },
        ],
        sumAssured: '7L',
        payInfo: ['5493', '12400'],
        variant: 'blue',
    },
]

export const HealthFeaturesPreferencesList = [
    {
        id: 1,
        title: 'No Co-Pay',
        subtitle:
            'Copays are flat fees you pay towards doctor visits or prescriptions at the time of service.',
    },
    {
        id: 2,
        title: 'No Room Limit',
        subtitle:
            'Limit imposed on the coverage of rent and other boarding expenses in the hospital.',
    },
    {
        id: 3,
        title: 'Health Checkup',
        subtitle:
            'Provides medical check-up facilities which are an essential part to stay healthy.',
    },
    {
        id: 4,
        title: 'Maternity Cover',
        subtitle:
            'Maternity expenses towards the delivery of a baby / treatment-related to pregnancy can be covered',
    },
    {
        id: 5,
        title: 'Critical Illness',
        subtitle:
            'Lump sum cash payment if diagnosed with one of the pre determined illnesses.',
    },
    {
        id: 6,
        title: 'No Claim Bonus',
        subtitle: 'Rewards for not making a claim in the preceding years.',
    },
    {
        id: 7,
        title: 'Personal Accident Cover',
        subtitle:
            'Provides a comprehensive coverage for all expenses associated with accidents.',
    },
    {
        id: 8,
        title: 'Ayush Benefit',
        subtitle:
            'Provides medical expenses incurred for in-patient treatment taken under Ayurveda.',
    },
]
