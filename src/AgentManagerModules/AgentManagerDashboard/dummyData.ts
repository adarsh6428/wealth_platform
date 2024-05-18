import { IActivityDetails } from 'src/utilities'

export const dummyActivityDetails: IActivityDetails[] = [
    {
        activityName: 'General Catch Up',
        uniqueID: '1',
        startDate: '2023-11-15',
        endDate: null,
        closedDate: '2023-11-15',
        taskHeading: 'General Catch Up',
        taskSubHeading: 'General Catch Up',
        taskDescription: 'General Catch Up',
        remarks: null,
        status: 'Open',
        redirectionURL: null,
        assignedTo: '1',
        assignedBy: '1',
        createdon: '2023-11-15',
        createdby: '1',
        updatedon: null,
        updatedby: null,
        otherKeyID: null,
        id: '1',
    },
    {
        activityName: 'General Catch Up',
        uniqueID: '2',
        startDate: '2023-11-15',
        endDate: null,
        closedDate: '2023-11-15',
        taskHeading: 'General Catch Up',
        taskSubHeading: 'General Catch Up',
        taskDescription: 'General Catch Up',
        remarks: null,
        status: 'Open',
        redirectionURL: null,
        assignedTo: '1',
        assignedBy: '1',
        createdon: '2023-11-15',
        createdby: '1',
        updatedon: null,
        updatedby: null,
        otherKeyID: null,
        id: '2',
    },
]

export const dummyAgentManagerQuickLink = [
    {
        label: 'Pending Applications',
        count: 0,
        data: [],
        isFetching: false,
        redirectTo: '/mutual-funds/cart',
    },
    {
        label: 'Pending FNA',
        count: 0,
        data: [],
        isFetching: false,
        redirectTo: '/fna',
    },
    {
        label: 'Pending Applications',
        count: 0,
        data: [],
        isFetching: false,
        redirectTo: '/mutual-funds/cart',
    },
    {
        label: 'Pending FNA',
        count: 0,
        data: [],
        isFetching: false,
        redirectTo: '/fna',
    },
]

export const efficiencyDummyData = [
    {
        label: 'Prospects to Leads',
        days: null,
        details: {
            score: 245,
            total: 510,
            description:
                'Around 50% of the assigned prospects where converted into leads.',
        },
    },
    {
        label: 'Leads Added vs Sales',
        days: null,
        details: {
            score: 200,
            total: 245,
            description:
                'Sales were made to almost 80% of the leads you added in the last 6 months.',
        },
    },
    {
        label: 'Conversion Time',
        days: 5,
        details: {
            score: 200,
            total: 245,
            description:
                'A very good conversion time indeed. Your peers usually take around 8-9 days to convert a lead.',
        },
    },
]

export const insuranceBusiness = [
    {
        label: 'Life Insurance',
        details: {
            score: 2409,
            total: 1234110,
            variant: 'high' as const,
            description: '21% higher than last 6 months',
        },
    },
    {
        label: 'Health Insurance',
        details: {
            score: 1211,
            total: 569310,
            variant: 'high' as const,
            description: '32% higher than last 6 months',
        },
    },
    {
        label: 'Motor Insurance',
        details: {
            score: 1382,
            total: 1412330,
            variant: 'low' as const,
            description: '12% lower than last 6 months',
        },
    },
]

export const otherBusiness = [
    {
        label: 'Mutual Funds',
        details: {
            score: 2409,
            total: 11234110,
            variant: 'high' as const,
            description: '21% higher than last 6 months',
            totalLabel: 'Sum Total AUM',
        },
    },
    // {
    //     label: 'Fixed Deposits',
    //     details: {
    //         score: 1211,
    //         total: 569310,
    //         variant: 'high' as const,
    //         description: '32% higher than last 6 months',
    //         totalLabel: 'Total Value',
    //     },
    // },
]

export const dummyEfficiencyGraphData = [
    {
        label: 'FNA Adoption',
        graphYLabel: 'Number of Policies',
        target: 50,
        data: [10, 20, 50, 30, 40, 60, 70, 80],
    },
    {
        label: 'Goal Tagging Adoption',
        graphYLabel: 'Number of Policies',
        target: 30,
        data: [10, 20, 50, 30, 40, 20, 70, 80],
    },
    {
        label: 'Daily Activity Closures',
        graphYLabel: 'Number of Policies',
        target: 70,
        data: [10, 25, 40, 30, 40, 60, 70, 80],
    },
]

export const dummyInsuranceBusinessGraphData = [
    {
        label: 'FNA Adoption',
        graphYLabel: 'Number of Policies',
        target: 70,
        loginData: [20, 30, 60, 40, 50, 70, 80, 90],
        insuranceData: [10, 20, 50, 30, 40, 60, 70, 80],
    },
    {
        label: 'Goal Tagging Adoption',
        graphYLabel: 'Number of Policies',
        target: 70,
        loginData: [20, 30, 70, 35, 50, 30, 80, 100],
        insuranceData: [10, 20, 50, 30, 40, 20, 70, 80],
    },
    {
        label: 'Daily Activity Closures',
        graphYLabel: 'Number of Policies',
        target: 80,
        loginData: [30, 35, 50, 40, 50, 70, 75, 100],
        insuranceData: [10, 25, 40, 30, 40, 60, 70, 80],
    },
]
export const dummyPipelineGraphData = [
    {
        label: 'Applications Pipeline',
        graphYLabel: 'Number of MF sold',
        target: [30],
        data: [90, 85, 70, 65, 50, 45, 30, 20],
        xLabel: [
            ['Open', 'Leads', '311'],
            ['Instrument', 'Chosen', '272'],
            ['Product', 'Chosen', '134'],
            ['Application', 'Form Pending', '112'],
            ['Payment', 'Pending', '87'],
            ['Documents', 'Pending', '32'],
            ['Add. Requirements', 'Pendin', '12'],
            [''],
        ],
    },
    {
        label: 'Hiring',
        graphYLabel: 'Number of FDs Sold',
        target: [40],
        data: [100, 90, 70, 65, 50],
        xLabel: [
            ['Open Prospects'],
            ['Application Form Pending'],
            ['Certification Pending'],
            ['Training Pending'],
            [''],
        ],
    },
]

export const dummyOtherBusinessGraphData = [
    {
        label: 'FNA Adoption',
        graphYLabel: 'Number of MF sold',
        target: 30,
        data: [10, 20, 50, 30, 40, 60, 70, 80],
    },
    // {
    //     label: 'Goal Tagging Adoption',
    //     graphYLabel: 'Number of FDs Sold',
    //     target: 40,
    //     data: [10, 20, 50, 30, 40, 20, 70, 80],
    // },
]
