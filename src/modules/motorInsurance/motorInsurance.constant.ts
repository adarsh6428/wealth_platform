export const addOnsList = [
    {
        id: 1,
        isMandatory: true,
        label: 'Personal Accident Cover',
    },
    {
        id: 2,
        isMandatory: false,
        label: 'Zero Depreciation',
    },
    {
        id: 3,
        isMandatory: false,
        label: 'Consumables',
    },
    {
        id: 4,
        isMandatory: false,
        label: 'Engine Gear Box Cover',
    },
    {
        id: 5,
        isMandatory: false,
        label: 'NCB Protection',
    },
    {
        id: 6,
        isMandatory: false,
        label: 'Road Side Assistance',
    },
    {
        id: 7,
        isMandatory: false,
        label: 'Invoice Cover',
    },
    {
        id: 8,
        isMandatory: false,
        label: 'Key Replacement',
    },
    {
        id: 9,
        isMandatory: false,
        label: 'Tyre Cover',
    },
]

export const OffersList = [
    {
        id: 41,
        insurancePrice: 130000,
        monthlyPremium: 6230,
        addOns: {
            Base: 3000,
            'PA Cover': 405,
            'Zero Depreciation': 504,
            Consumables: 100,
            'Road Side Assistance': 100,
            'Key Replacement': 400,
        },
    },
    {
        id: 42,
        insurancePrice: 360000,
        monthlyPremium: 3230,
        addOns: {
            Base: 3000,
            'PA Cover': 405,
            'Zero Depreciation': 504,
            Consumables: 0,
            'Road Side Assistance': 0,
            'Key Replacement': 0,
        },
    },
    {
        id: 43,
        insurancePrice: 760000,
        monthlyPremium: 6320,
        addOns: {
            Base: 9000,
            'PA Cover': 450,
            'Zero Depreciation': 630,
            Consumables: 600,
            'Road Side Assistance': 0,
            'Key Replacement': 60,
        },
    },
    {
        id: 44,
        insurancePrice: 820000,
        monthlyPremium: 5280,
        addOns: {
            Base: 12000,
            'PA Cover': 650,
            'Zero Depreciation': 0,
            Consumables: 400,
            'Road Side Assistance': 0,
            'Key Replacement': 0,
        },
    },
    {
        id: 45,
        insurancePrice: 1210000,
        monthlyPremium: 12430,
        addOns: {
            Base: 16850,
            'PA Cover': 0,
            'Zero Depreciation': 0,
            Consumables: 0,
            'Road Side Assistance': 0,
            'Key Replacement': 0,
        },
    },
    {
        id: 46,
        insurancePrice: 890000,
        monthlyPremium: 10860,
        addOns: {
            Base: 9250,
            'PA Cover': 600,
            'Zero Depreciation': 400,
            Consumables: 300,
            'Road Side Assistance': 600,
            'Key Replacement': 100,
        },
    },
]

export const filterOpType = ['Comprehensive', 'Third Party', 'Own Damage']

export const filterOpTenure = ['1 Year', '2 Year', '3 Year']

export const filterOpIdv = ['Lowest', 'Highest', 'Choose Yours']

export const filterOpNCB = ['10%', '20%', '30%', '40%', '50%']
