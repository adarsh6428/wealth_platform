interface IEfficiencyDataMaster {
    [key: string]: {
        label: string
        description?: (count: number) => string
        tooltipText?: string
    }
}
export const EfficiencyDataMaster: IEfficiencyDataMaster = {
    PROSPECTS_LEAD: {
        label: 'Prospects to Leads',
        description: (count: number) =>
            `Around ${count}% of the assigned prospects where converted into leads.`,
        tooltipText:
            'Measures how effectively an insurance agent turns initial prospects into qualified leads who are likely to become customers.',
    },
    LEAD_SALES: {
        label: 'Leads Added vs Sales',
        description: (count: number) =>
            `Sales were made to almost ${count}% of the leads you added in the last 6 months.`,
        tooltipText:
            'Measures how many leads convert to actual sales, indicating the effectiveness of lead nurturing and closing techniques.',
    },
    CONVERSION_TIME: {
        label: 'Conversion Time',
        description: (day: number) =>
            `You are taking ${day} days to convert a lead into a sale.`,
        tooltipText:
            'Tracks the average time it takes for a lead to become a paying customer, highlighting areas for potential optimisation in the sales process.',
    },
}

export const EfficiencyChartDataMaster: IEfficiencyDataMaster = {
    FNA_ADOPTION: {
        label: 'FNA Adoption',
        tooltipText:
            'Gauges the percentage of clients using the Financial Needs Analysis (FNA) tool, showing engagement with comprehensive financial planning.',
    },
    GOAL_ADOPTION: {
        label: 'Goal Tagging Adoption',
        tooltipText:
            'Measures the use of goal-setting features within the client management system in WealthRight app, reflecting commitment to long-term financial planning.',
    },
    ACTIVITY_CLOSURE: {
        label: 'Daily Activity Closures',
        tooltipText:
            'Tracks the number of sales-related tasks completed each day, providing insight into productivity and focus on revenue-generating activities.',
    },
}

export const DefaultAgentOption = { label: 'All Assigned Agents', value: 'all' }
