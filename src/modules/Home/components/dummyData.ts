export const quickLinks = [
    {
        label: 'Pending Applications',
        value: '11',
        pendingUser: [
            {
                name: 'Neha Sharma',
                mobileNo: '9937345678',
                lastIntraction: 'Never',
                address: '28M, Non-Smoker, Mumbai, Unmarried',
                addedDate: '23rd July, 23',
                byWhomAdded: 'Manager Assignment',
            },
            {
                name: 'Rajeev Kapoor',
                mobileNo: '9876543210',
                lastIntraction: '1st January, 24',
                address: '35F, Smoker, Delhi, Married',
                addedDate: '2nd August, 23',
                byWhomAdded: 'Senior Associate',
            },
            {
                name: 'Amita Verma',
                mobileNo: '8765432109',
                lastIntraction: '20th December, 23',
                address: '42B, Non-Smoker, Bangalore, Unmarried',
                addedDate: '15th September, 23',
                byWhomAdded: 'Team Lead',
            },
        ],
    },
    {
        label: 'Pending FNA',
        value: '4',
        pendingUser: [
            {
                name: 'Sanjay Patel',
                mobileNo: '9456789012',
                lastIntraction: '5th February, 24',
                address: '18P, Smoker, Pune, Married',
                addedDate: '10th October, 23',
                byWhomAdded: 'HR Coordinator',
            },
        ],
    },
    {
        label: 'Newly Assigned',
        value: '01',
        pendingUser: [
            {
                name: 'Anita Singh',
                mobileNo: '8761234509',
                lastIntraction: '15th March, 24',
                address: '',
                addedDate: '5th November, 23',
                byWhomAdded: 'Project Manager',
            },
            {
                name: 'Rahul Mehta',
                mobileNo: '7890123456',
                lastIntraction: '7th April, 24',
                address: '',
                addedDate: '20th November, 23',
                byWhomAdded: 'Technical Lead',
            },
            {
                name: 'Priya Kapoor',
                mobileNo: '9012345678',
                lastIntraction: '25th May, 24',
                address: '',
                addedDate: '3rd December, 23',
                byWhomAdded: 'Recruitment Specialist',
            },
        ],
    },
    {
        label: 'Expiring Quotes',
        value: '6',
        user: [
            {
                insuranceType: 'HEALTH INSURANCE',
                name: 'Aryan Vikram Kapoor',
                insuranceName: 'Max Health VitalShield',
                exprieDate: '23rd July, 24',
            },
            {
                insuranceType: 'LIFE INSURANCE',
                name: 'Priya Sharma',
                insuranceName: 'SecureLife Plus',
                exprieDate: '15th September, 25',
            },
            {
                insuranceType: 'AUTO INSURANCE',
                name: 'Raj Patel',
                insuranceName: 'SafeDriveGuard',
                exprieDate: '10th May, 23',
            },
            {
                insuranceType: 'TRAVEL INSURANCE',
                name: 'Sara Khan',
                insuranceName: 'ExplorerCare',
                exprieDate: '8th December, 24',
            },
        ],
    },
    { label: 'Expiring FNAs', value: '00' },
]

export const activities = [
    {
        label: 'Policy Renewal',
        value: 'Arjun Sengupata | ReAssure 2.0 ₹14,000',
        icon: '/assets/icons/rupeeRenewal.svg',
        activitiesInfo: {
            status: 'OPEN',
            priority: 'High',
            title: 'Renewal Payment Collection',
            discription:
                'Advise client to pay their renewal fee to avoid their policy from getting lapsed.',
            name: 'Arjun Sengupta',
            mobileNo: '+91 9383133193',
            assureNo: 'ReAssure 2.0',
            uuidNo: '#49301-2331-22JF',
            expiryDate: '6th July, 23',
            renewalAmount: '34,0000',
            assurImg: '/assets/images/appoloLifeIns.svg',
        },
    },
    {
        label: 'Client’s Birthday',
        value: 'Ishika Deshmukh | 26F',
        icon: '/assets/icons/gift.svg',
        activitiesInfo: {
            status: 'OPEN',
            priority: 'High',
            name: 'Arjun Sengupta',
            mobileNo: '+91 9383133193',
            age: '34',
        },
    },
    {
        label: 'NEW LEARNING MATERIAL',
        value: 'Motor Sales Mastery Course.',
        icon: '/assets/icons/cap.svg',
        activitiesInfo: {
            status: 'OPEN',
            priority: 'High',
            title: 'Learning Material',
            discription:
                'Manager (Vijay Kulkarni) has assigned a new course for you to acquire exciting new skills.',
            Img: '/assets/images/appoloLifeIns.svg',
            skill: 'Soft skills to improve sales performance.',
            skillDiscription:
                'Master the art of connection, close more deals, and skyrocket your sales performance - unleash your soft skills and become a top-selling powerhouse!',
        },
    },
]

export const pendingActivities = [
    {
        label: 'Policy Renewal',
        value: 'Arjun Sengupata | ReAssure 2.0 ₹14,000',
        icon: '/assets/icons/rupeeRenewal.svg',
    },
    {
        label: 'Client’s Birthday',
        value: 'Ishika Deshmukh | 26F',
        icon: '/assets/icons/gift.svg',
    },
    {
        label: 'NEW LEARNING MATERIAL',
        value: 'Motor Sales Mastery Course.',
        icon: '/assets/icons/cap.svg',
    },
]

export const activityLog = [
    {
        id: '36840282233462',
        activityScheduleId: 'CUST00096532_897842092942',
        nextActivityDate: null,
        remark: 'Testing First',
        stages: 'Denied',
        status: 'Postponed',
        createdBy: 'US654321',
        createdon: '2024-02-16T12:40:00.000',
        isdeleted: false,
    },
    {
        id: '36871486022107',
        activityScheduleId: 'CUST00096532_897842092942',
        nextActivityDate: null,
        remark: 'Testing Second',
        stages: 'REQUEST_CLOSED',
        status: 'DENIED',
        createdBy: 'US654321',
        createdon: '2024-02-16T13:32:00.000',
        isdeleted: false,
    },
    {
        id: '36872108920653',
        activityScheduleId: 'CUST00096532_897842092942',
        nextActivityDate: null,
        remark: 'Testing Third',
        stages: 'REQUEST_RESCHEDULE',
        status: 'REQUEST_FOR_APPROVAL',
        createdBy: 'US654321',
        createdon: '2024-02-16T13:33:00.000',
        isdeleted: false,
    },
    {
        id: '36894360170711',
        activityScheduleId: 'CUST00096532_897842092942',
        nextActivityDate: null,
        remark: 'Testing Third',
        stages: 'REQUEST_RESCHEDULE',
        status: 'CLOSED',
        createdBy: 'US654321',
        createdon: '2024-02-16T14:10:00.000',
        isdeleted: false,
    },
    {
        id: '36896579538101',
        activityScheduleId: 'CUST00096532_897842092942',
        nextActivityDate: null,
        remark: 'Testing Third',
        stages: 'REQUEST_RESCHEDULE',
        status: 'APPROVED',
        createdBy: 'US654321',
        createdon: '2024-02-16T14:14:00.000',
        isdeleted: false,
    },
    {
        id: '36896579538106',
        activityScheduleId: 'CUST00096532_897842092942',
        nextActivityDate: null,
        remark: 'Testing Third',
        stages: 'REQUEST_RESCHEDULE',
        status: 'APPROVED',
        createdBy: 'US654321',
        createdon: '2024-02-16T14:14:00.000',
        isdeleted: false,
    },
]
