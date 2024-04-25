export const PortfolioContentData = [
    {
        id: 4562,
        planName: 'SecureLife TermShield',
        planCompany: 'Insurance Comp',
        policyType: 'New',
        policySubType: 'Term',
        customerName: 'Aarav Raj Sharma',
        status: 'Active',
        soldOn: '23rs Nov, 23',
        insuranceType: 'Term Insurance',
        amounts: {
            premiumDetails: {
                premiumAmount: 14000,
                frequency: 'Yearly',
                paidDate: '23rd Jan, 2024',
            },
            coverage: {
                coverageAmount: 1500000,
                riders: [
                    {
                        name: 'Critical Illness',
                        amount: 500000,
                    },
                    {
                        name: 'Accidental Death',
                        amount: 500000,
                    },
                ],
            },
            totalAmount: 2000000,
        },
    },
    {
        id: 7891,
        planName: 'LifeGuard Secure Plus',
        planCompany: 'XYZ Insurance',
        policyType: 'Renewal',
        policySubType: 'Whole Life',
        customerName: 'Sophia Patel',
        status: 'Inactive',
        soldOn: '15th Feb, 22',
        insuranceType: 'Whole Life Insurance',
        amounts: {
            premiumDetails: {
                premiumAmount: 18000,
                frequency: 'Quarterly',
                paidDate: '15th Mar, 2024',
            },
            coverage: {
                coverageAmount: 2000000,
                riders: [
                    {
                        name: 'Total Permanent Disability',
                        amount: 800000,
                    },
                    {
                        name: 'Critical Illness',
                        amount: 700000,
                    },
                ],
            },
            totalAmount: 2800000,
        },
    },
    {
        id: 1123,
        planName: 'FamilyGuard HealthShield',
        planCompany: 'ABC Insure',
        policyType: 'New',
        policySubType: 'Health',
        customerName: 'Riya Verma',
        status: 'Active',
        soldOn: '10th Dec, 23',
        insuranceType: 'Health Insurance',
        amounts: {
            premiumDetails: {
                premiumAmount: 8000,
                frequency: 'Monthly',
                paidDate: '10th Jan, 2024',
            },
            coverage: {
                coverageAmount: 500000,
                riders: [
                    {
                        name: 'Critical Illness',
                        amount: 200000,
                    },
                ],
            },
            totalAmount: 700000,
        },
    },
    {
        id: 9876,
        planName: 'SecureFuture ChildProtect',
        planCompany: 'Future Insurances',
        policyType: 'New',
        policySubType: 'Child',
        customerName: 'Arjun Khanna',
        status: 'Active',
        soldOn: '5th Mar, 23',
        insuranceType: 'Child Insurance',
        amounts: {
            premiumDetails: {
                premiumAmount: 12000,
                frequency: 'Quarterly',
                paidDate: '5th Apr, 2024',
            },
            coverage: {
                coverageAmount: 1000000,
                riders: [
                    {
                        name: 'Education Benefit',
                        amount: 400000,
                    },
                    {
                        name: 'Accidental Death',
                        amount: 300000,
                    },
                ],
            },
            totalAmount: 1700000,
        },
    },
    {
        id: 3456,
        planName: 'RetireWell PensionPlan',
        planCompany: 'Retirement Solutions Ltd.',
        policyType: 'New',
        policySubType: 'Pension',
        customerName: 'Neha Kapoor',
        status: 'Inactive',
        soldOn: '18th Aug, 22',
        insuranceType: 'Pension Plan',
        amounts: {
            premiumDetails: {
                premiumAmount: 20000,
                frequency: 'Yearly',
                paidDate: '18th Sep, 2024',
            },
            coverage: {
                coverageAmount: 0,
                riders: [],
            },
            totalAmount: 0,
        },
    },
    {
        id: 5678,
        planName: 'FutureSecure Savings',
        planCompany: 'Future Insurances',
        policyType: 'Renewal',
        policySubType: 'Savings',
        customerName: 'Karthik Mehta',
        status: 'Active',
        soldOn: '8th May, 22',
        insuranceType: 'Savings Plan',
        amounts: {
            premiumDetails: {
                premiumAmount: 15000,
                frequency: 'Monthly',
                paidDate: '8th Jun, 2024',
            },
            coverage: {
                coverageAmount: 800000,
                riders: [
                    {
                        name: 'Accidental Disability',
                        amount: 300000,
                    },
                ],
            },
            totalAmount: 1100000,
        },
    },
    {
        id: 2345,
        planName: 'TravelGuard Explorer',
        planCompany: 'Insure ABC',
        policyType: 'New',
        policySubType: 'Travel',
        customerName: 'Priya Sharma',
        status: 'Active',
        soldOn: '12th Sep, 23',
        insuranceType: 'Travel Insurance',
        amounts: {
            premiumDetails: {
                premiumAmount: 5000,
                frequency: 'Yearly',
                paidDate: '12th Oct, 2024',
            },
            coverage: {
                coverageAmount: 300000,
                riders: [
                    {
                        name: 'Emergency Medical Expense',
                        amount: 100000,
                    },
                    {
                        name: 'Trip Cancellation',
                        amount: 50000,
                    },
                ],
            },
            totalAmount: 450000,
        },
    },
]

export interface PremiumDetails {
    premiumAmount: number
    frequency: string
    paidDate: string
}

export interface Rider {
    name: string
    amount: number
}

export interface Coverage {
    coverageAmount: number
    riders: Rider[]
}

export interface Amounts {
    premiumDetails: PremiumDetails
    coverage: Coverage
    totalAmount: number
}

export interface PortfolioItem {
    id: number
    planName: string
    planCompany: string
    policyType: string
    policySubType: string
    customerName: string
    status: string
    soldOn: string
    insuranceType: string
    amounts: Amounts
}
