export const dataForParams = [
    {
        name: 'Sales',
        contentSection: [
            {
                heading: 'Core Sales Metrics',
                content: [
                    {
                        title: 'Sales Volume',
                        description:
                            "Measures how many policies or investment plans (SIPs) you've sold compared to your target. It's a simple ratio of actual sales to your goal.",
                    },
                    {
                        title: 'Client Creation Efficiency',
                        description:
                            "Assesses how effectively you're converting potential leads into actual clients, with a focus on digital onboarding (eKYC).",
                    },
                    {
                        title: 'Conversion Rate',
                        description:
                            "Tracks how well you're turning cold leads (initial contacts) into warm leads (those interested in buying).",
                    },
                    {
                        title: 'Cross-Selling Rate',
                        description:
                            "Calculates how often you're selling additional products to your existing client base.",
                    },
                    {
                        title: 'Cross-Selling Rate',
                        description:
                            "Calculates how often you're selling additional products to your existing client base.",
                    },
                    {
                        title: 'Sales Volume',
                        description:
                            "Measures how many policies or investment plans (SIPs) you've sold compared to your target. It's a simple ratio of actual sales to your goal.",
                    },
                ],
            },
            {
                heading: 'Product and Suitability',
                content: [
                    {
                        title: 'Product Diversification',
                        description:
                            "Evaluates whether your sales are spread across different product types, ensuring you're not overly reliant on just one or two products.",
                    },
                    {
                        title: 'Suitability Rate',
                        description:
                            "Measures how often you're selling products that align with what's recommended for the client's needs",
                    },
                    {
                        title: 'FTR (First Time Right) Rate',
                        description:
                            'Tracks how often applications are submitted correctly the first time, minimizing delays and rework',
                    },
                ],
            },
            {
                heading: 'Consistency and Client Satisfaction',
                content: [
                    {
                        title: 'Monthly Consistency',
                        description:
                            "Assesses how regularly you're making sales each month, indicating consistent performance.",
                    },
                    {
                        title: 'Free Look Cancellation Rate',
                        description:
                            'Measures how often clients change their minds and cancel within the free look period after purchase.',
                    },
                    {
                        title: 'Service Rate',
                        description:
                            "Evaluates how effectively you're addressing and resolving customer service requests.",
                    },
                ],
            },
        ],
    },
    {
        name: 'Training',
        contentSection: [
            {
                heading: 'noHeading',
                content: [
                    {
                        title: 'Timely Course Completion',
                        description:
                            'Measures the percentage of assigned training courses completed on or before the deadline.',
                    },
                    {
                        title: 'Time Investment',
                        description:
                            'Evaluates the number of hours dedicated to training compared to the minimum requirement, ensuring sufficient engagement.',
                    },
                    {
                        title: 'Exam Efficiency',
                        description:
                            'Calculates the average number of attempts needed to pass training exams, indicating learning speed and comprehension',
                    },
                    {
                        title: 'Re-assignment Rate',
                        description:
                            'Tracks how often courses need to be reassigned, which can reveal areas where understanding may be lacking',
                    },
                ],
            },
        ],
    },
    {
        name: 'Ticket Size',
        contentSection: [
            {
                heading: 'noHeading',
                content: [
                    {
                        title: 'Life Insurance',
                        description: 'Average policy size vs. target.',
                    },
                    {
                        title: 'Health Insurance',
                        description: 'Average policy size vs. target.',
                    },
                    {
                        title: 'SIP (Systematic Investment Plan)',
                        description: 'Average investment amount vs. target.',
                    },
                    {
                        title: 'Lumpsum Investments',
                        description: 'Average investment amount vs. target.',
                    },
                    {
                        title: 'Fixed Deposits (FD)',
                        description: 'Average deposit amount vs. target.',
                    },
                    {
                        title: 'Motor Insurance',
                        description: 'Average policy size vs. target.',
                    },
                ],
            },
        ],
    },
    {
        name: "Client's Rating",
        contentSection: [
            {
                heading: 'noHeading',
                content: [
                    {
                        title: 'Average Rating',
                        description: 'The mean score given by clients',
                    },
                    {
                        title: 'Number of Ratings',
                        description: 'The total number of ratings received.',
                    },
                    {
                        title: 'Time Range',
                        description:
                            'The period over which ratings were collected.',
                    },
                ],
            },
        ],
    },
    {
        name: 'Persistency',
        contentSection: [
            {
                heading: 'noHeading',
                content: [
                    {
                        title: 'noTitle',
                        description:
                            "It's determined by dividing the number of policies receiving timely premium payments by the total number of active policies.",
                    },
                ],
            },
        ],
    },
    {
        name: 'Activity Management',
        contentSection: [
            {
                heading: 'noHeading',
                content: [
                    {
                        title: 'New Business Activities',
                        description:
                            'Evaluates how well they complete tasks related to acquiring new clients.',
                    },
                    {
                        title: 'Run Business Activities',
                        description:
                            'Assesses their performance in managing existing client relationships and policies.',
                    },
                    {
                        title: 'Manage Relationship Activities',
                        description:
                            'Measures their efforts in building and maintaining relationships with clients',
                    },
                    {
                        title: 'Self Training Activities',
                        description:
                            'Tracks their engagement with self-improvement and learning opportunities.',
                    },
                ],
            },
        ],
    },
    {
        name: 'FNA Completion',
        contentSection: [
            {
                heading: 'noHeading',
                content: [
                    {
                        title: 'FNA Completion Rate',
                        description:
                            'The percentage of clients who have a completed Financial Needs Analysis (FNA), which is a crucial tool for understanding their financial goals and needs.',
                    },
                    {
                        title: 'Revisited FNA Rate',
                        description:
                            'Among eligible clients (those whose financial situations might have changed), the percentage who have had their FNAs updated, ensuring plans stay relevant.',
                    },
                    {
                        title: 'Retirement Goal Achievement',
                        description:
                            'The percentage of clients who have a retirement goal in their FNA, indicating the advisor is addressing this crucial long-term need.',
                    },
                    {
                        title: 'FNA Stability',
                        description:
                            'Measures how often the FNA is changed for clients. Frequent changes might suggest instability in the financial plan or a lack of client commitment.',
                    },
                ],
            },
        ],
    },
]

export const performanceMarks = [
    {
        value: 0,
        label: 'White',
    },
    {
        value: 40,
        label: 'Green',
    },
    {
        value: 60,
        label: 'Yellow',
    },
    {
        value: 80,
        label: 'Black',
    },
]

// export const performanceMarksPercentage = [
//     { value: 0, label: '0%' },
//     { value: 40, label: '40%' },
//     { value: 60, label: '60%' },
//     { value: 80, label: '80%' },
//     { value: 100, label: '100%' },
// ]

export const beltNameMap = {
    'White-Belt': {
        name: 'White Belt',
        color: '#FFFFFF',
    },
    'Green-Belt': {
        name: 'Green Belt',
        color: '#75FF93',
    },
    'Yellow-Belt': {
        name: 'Yellow Belt',
        color: '#EBE31C',
    },
    'Black-Belt': {
        name: 'Black Belt',
        color: '#33BADD',
    },
}

export const performanceDataTierBenefits = [
    {
        name: 'Performance Bonuses',
        info: 'Eligible for lucrative performance bonuses on top of your regular commissions.',
        applicable: ['White-Belt', 'Green-Belt', 'Yellow-Belt', 'Black-Belt'],
    },
    {
        name: 'Higher commission rates',
        info: 'You enjoy a high commission structure that rewards your hard work and dedication.',
        applicable: ['Green-Belt', 'Yellow-Belt', 'Black-Belt'],
    },
    {
        name: 'Health and Wellness Programs',
        info: 'Take advantage of our wellness initiatives, including gym memberships, fitness classes, and health screenings, all designed to support your overall health.',
        applicable: ['Yellow-Belt', 'Black-Belt'],
    },
    {
        name: 'Company-sponsored Retreats or Events',
        info: 'Foster camaraderie with your team through company-sponsored retreats, social events, and conferences. Build strong connections while enjoying exclusive experiences.',
        applicable: ['Black-Belt'],
    },
]
