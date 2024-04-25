interface IEfficiencyDataMaster {
    [key: string]: {
        label: string
        description?: (count: number) => string
    }
}
export const EfficiencyDataMaster: IEfficiencyDataMaster = {
    PROSPECTS_LEAD: {
        label: 'Prospects to Leads',
        description: (count: number) =>
            `Around ${count}% of the assigned prospects where converted into leads.`,
    },
    LEAD_SALES: {
        label: 'Leads Added vs Sales',
        description: (count: number) =>
            `Sales were made to almost ${count}% of the leads you added in the last 6 months.`,
    },
    CONVERSION_TIME: {
        label: 'Conversion Time',
        description: (day: number) =>
            `You are taking 8-9 days to convert a lead into a sale.`,
    },
}

export const EfficiencyChartDataMaster: IEfficiencyDataMaster = {
    FNA_ADOPTION: {
        label: 'FNA Adoption',
    },
    GOAL_ADOPTION: {
        label: 'Goal Tagging Adoption',
    },
    ACTIVITY_CLOSURE: {
        label: 'Daily Activity Closures',
    },
}

export const DefaultAgentOption = { label: 'All Assigned Agents', value: 'all' }
