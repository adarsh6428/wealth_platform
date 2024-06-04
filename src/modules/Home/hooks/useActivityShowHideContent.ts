interface Details {
    [key: string]: {
        dateFromTo?: boolean
        activityTitle?: boolean
        activityDesc?: boolean
        customerAgentDetail?: boolean
        planProductDetail?: boolean
        moreText1?: boolean
        moreText2?: boolean
        assignedBy?: boolean
    }
}

export const handleShowHideContent = (activityType: string) => {
    const defaultDataShow = {
        dateFromTo: true,
        activityTitle: true,
        activityDesc: true,
        customerAgentDetail: true,
    }

    const details: Details = {
        NEW_LEADS_ASSIGNED: {
            moreText1: true,
        },
        MEETING: {
            moreText1: true,
        },
        MANDATE_APPROVAL_FAILED: {
            moreText1: true,
            moreText2: true,
        },
    }

    return {
        ...defaultDataShow,
        ...details[activityType],
    }
}
