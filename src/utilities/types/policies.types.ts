export interface IPolicy {
    label: string
    key: string
    icon: string
    price: string
    chips: {
        label: string
        color: string
    }[]
    moreInfo: {
        label: string
        value: string
    }[]
}

export interface TabPanelProps {
    children?: React.ReactNode
    index: number
    value: number
}

export interface ISelectedPolicy {
    selectedPolicy: {
        label: string
        key: string
        icon: string
        price: string
        chips: { label: string; color: string }[]
        additionalInfo: { label: string; value: string }[]
        moreInfo: { label: string; value: string }[]
        freeBenefits: { label: string; value: string; isIncluded: boolean }[]
        paidBenefits: {
            label: string
            value: string
            isIncluded: boolean
            price: string
        }[]
        coverage: { label: string; value: string; isIncluded: boolean }[]
    }
}

export interface IPaymentPlanDetailsForm {
    covidVaccination: boolean
    doses: string
    maritalStatus: boolean
    isSpouseWorking: boolean
}
