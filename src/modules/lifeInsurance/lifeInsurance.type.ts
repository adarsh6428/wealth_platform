import { Nullable } from 'src/utilities'

export interface ILifeInsuranceOffer {
    status: string
    remarks: string
    productId: number
    companyName: string
    productType: Nullable<string>
    productName: string
    modalPremium: number
    sumAssured: number
    survivalBenefit: number
    policyTerm: number
    premiumPaymentTerm: number
    productImage: Nullable<string>
    prodInputs: IProdInput[]
    bijson: string
    bijsonGraph: string
    prodFeatures: IProdFeature[]
    productContent: IProdContent[]
    claimSettlment: string
    companyID: string
    financialYear: string
    transactionid: number
    isBaseProduct: boolean
    optionId: number
    isUlip: number
    optionName: string
    cardDescription: string
    modalPremWithTax: number
    tax: number
}

export interface IProdFeature {
    benTitle: string
    featuresName: string
    isAvail: TIsAvail
    details: string
    benID: string
    optionId: string
}

export type TIsAvail = 'False' | 'True'

export interface IProdInput {
    key: string
    value: Nullable<number | string>
}

export interface IProdContent {
    productId: number
    type: string
    contentType: string
    contentURL: null
    contentHeading: string
    contentSubHeading: string
    content: string
    amount: null
}
