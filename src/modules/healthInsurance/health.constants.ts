export const SumAssuredOptions = [
    'Any',
    '5L',
    '10L',
    '15L',
    'Choose Yours (Enter Value)',
]

export const WaitingPeriodOptions = ['Any', '1Y', '2Y', '3Y']

export const InsurerFilterOptions = [
    'Any',
    'Aditya Birla',
    'DIGIT',
    'HDFC ERGO',
]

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

export const ProductRiderMap = [
    {
        ProductName: 'Critical Illness Benefit Rider',
        ShortForm: 'CI',
        ProductId: 10006,
        RiderId: 20002,
        CoverageType: 'INDI',
        CalculationType: 'Aggregate',
    },
    {
        ProductName: 'Critical Illness Benefit Rider',
        ShortForm: 'CI',
        ProductId: 10006,
        RiderId: 20002,
        CoverageType: 'INFF',
        CalculationType: 'Aggregate',
    },
    {
        ProductName: 'Criticl Illness Benefit Rider',
        ShortForm: 'CI',
        ProductId: 10006,
        RiderId: 20002,
        CoverageType: 'INFI',
        CalculationType: 'Separate',
    },
    {
        ProductName: 'OPD Rider',
        ShortForm: 'OPD',
        ProductId: 10006,
        RiderId: 20003,
        CoverageType: 'INDI',
        CalculationType: 'Aggregate',
    },
    {
        ProductName: 'OPD Rider',
        ShortForm: 'OPD',
        ProductId: 10006,
        RiderId: 20003,
        CoverageType: 'INFF',
        CalculationType: 'Aggregate',
    },
    {
        ProductName: 'OPD Rider',
        ShortForm: 'OPD',
        ProductId: 10006,
        RiderId: 20003,
        CoverageType: 'INFI',
        CalculationType: 'Aggregate',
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

export const HospitalsInArea = [
    {
        id: 1,
        name: 'Aarogyam Hospital - Mumbai',
        address:
            'Ground 1St And 2nd Floor Prem Tower Opp Cinemax Theatre S.V.Road Jawahar Nagar Goregaon (West)',
    },
    {
        id: 2,
        name: 'Aastha Maternity And Nursing Home (Prop. Renu Anoop Agarwal)',
        address: 'FIRST FLOOR BHOOMI RESIDENCY TRIVENI NAGAR KUKAR VILLAGE',
    },
    {
        id: 3,
        name: 'AASTHA NURSING HOME - Mumbai',
        address:
            '10 Narsingh Niwas 2Nd Floor Near Daud Baug Lane 126 J.P Road ANDHERI WEST',
    },
    {
        id: 4,
        name: 'ADITI HOSPITAL (PROP. SUNIL CHANDRABHAN AGRAWAL)',
        address:
            'PARAM RATAN 1st FLOOR JAKARIA ROAD OPP POST OFFICE MALAD WEST',
    },
    {
        id: 5,
        name: 'ANIDEEP EYE HOSPITAL AND INSTITUTE PVT LTD',
        address: 'Plot No 414 Next to Golden Tobacco S.V Road Vile Parle West',
    },
    {
        id: 6,
        name: 'APEX KIDNEY CARE PRIVATE LTD',
        address:
            '601 6TH FLOOR HOTEL PEARL 19 TH ROAD ABOVE MALHAR RESTAURANT CHEMBUR EAST',
    },
    {
        id: 7,
        name: 'ASHIRWAD MATERNITY AND NURSING HOME (PROP KISHORI DINENDRA KADAM)',
        address:
            'E-5 HIGHLAND PARK GURU GOBIND SINGH MARG MULUND COLONY MULUND WEST',
    },
    {
        id: 8,
        name: 'ATHARVA HOSPITAL AND RESEACH CENTRE',
        address:
            '101 1st Floor Sai Prasad Building Sion Kamgar CHS Ltd Near Cinemax Theater',
    },
    {
        id: 9,
        name: 'BALAJEE HOSPITAL MUMBAI',
        address:
            'SHAH ARCADE-3 NEAR PASSPORT OFFICE BUILDING NO.-3 RANI SATI MARG MALAD EAST',
    },
    {
        id: 10,
        name: 'BSES MG HOSPITAL',
        address:
            "MANAGED BY BRAHAMKUMARI'S GLOBAL HOSPITAL & RESEARCH CENTRE S V Road Opp Andheri Railway Station Andheri (W)",
    },
    {
        id: 11,
        name: 'DHANWANTARY HOSPITAL AND ICU',
        address: '545 Netaji Shubhash Road Mulund West',
    },
    {
        id: 12,
        name: "DR PATANI'S EYE CLINIC(Prop Jinesh Jayant Patani)",
        address: '210 R R REALITY TANK ROAD LBS MARG BHANDUP (WEST) -',
    },
    {
        id: 13,
        name: 'DR. SIMANDHAR EYE CARE CENTRE',
        address: 'A/203 HERITAGE HOLY CHS NEAR APNA BAZAR J.N. RD. MULUND WEST',
    },
    {
        id: 14,
        name: 'Health Hi-Tech Orthopaedic And Surgical Hospital(Prop. Ketan Anantrai Panchamia)',
        address:
            '51 Sai Krupa Dattamandir Road Dahanukrwadi Kandiwali West Maharashtra',
    },
    {
        id: 15,
        name: 'Kharghar Multispeciality Hospital',
        address: 'The Crown Frist Floor Plot No 15/16 Near DMART Khargarh',
    },
    {
        id: 16,
        name: 'Kids Clinic India Pvt Ltd (Cloudnine) Malad( A unit of Kids Clinic India Pvt Lt',
        address: 'Sidhachal Arcade CTS No 1084C and 1186A Link Road Malad East',
    },
]

export const insureGroup = [
    {
        label: 'User',
        insurerCategory: 'user',
        isActive: true,
        insurerMember: [
            {
                label: 'You',
                memberType: 'you',
                dob: '',
                isActive: true,
            },
            {
                label: 'Spouse',
                memberType: 'spouse',
                dob: '',
                isActive: false,
            },
        ],
    },
    {
        label: 'Children',
        insurerCategory: 'child',
        isActive: false,
        insurerMember: [
            {
                label: 'Son',
                memberType: 'son',
                dob: '',
                isActive: false,
            },
            {
                label: 'Daughter',
                memberType: 'daughter',
                dob: '',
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
                dob: '',
                isActive: false,
            },
            {
                label: 'Mother',
                memberType: 'mother',
                dob: '',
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
                dob: '',
                isActive: false,
            },
            {
                label: 'Grand Mother',
                value: 'gmother',
                dob: '',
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
                dob: '',
                isActive: false,
            },
            {
                label: 'Mother in Law',
                memberType: 'motherinlaw',
                dob: '',
                isActive: false,
            },
        ],
    },
]

export const insureGroupAllowDuplicate: string[] = ['child']

export const healthInsuranceSteps = [
    {
        id: 'members',
        label: 'Members to Insure',
    },
    {
        id: 'others',
        label: 'Other Details',
    },
]
