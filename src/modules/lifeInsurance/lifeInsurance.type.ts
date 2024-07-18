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

export interface IPostForMultipleQuote {
    ProductId: string
    Inputs: [
        {
            key: string
            value: string
        },
        {
            key: string
            value: string
        },
    ]
}

export interface IMultipleQuoteResponse {
    sachetName: string
    sachetDescription: string
    apiResponse: APIResponse
}

export interface APIResponse {
    status: string
    step: string
    message: string
    inputValidationStatus: InputValidationStatus[]
    biJson: string
    biJson2: string
    biJsonCustom: string
    transactionId: number
    quotationId: string
    choicE_QUOTEID: string
    productCode: null
    pdfurl: string
    pdfData: string
    dataBytes: null
    inputJson: string
    quotationData: QuotationDatum[]
}

export interface InputValidationStatus {
    productId: number
    platform: number
    failedCount: number
    generalError: string
    entryAge: string
    maturityAge: string
    sumAssured: string
    premium: string
    ulipSA: string
    miError: string
    samfError: string
    ageMasterId: number
    annualPremium: number
    modalPremium: number
    loadAnnPrems: number
    tax: number
    tax_2: number
    sa: number
    samf: number
    monthlyIncome: number
    modeFreq: number
    modeDisc: number
    riderMessage: string
    optionError: null[]
    ipKeyword: []
    ipKwMessage: []
    errorMessage: []
    wopProducts: []
    reverseCalcInput: number
    pt: number
    ppt: number
}

export interface QuotationDatum {
    key: string
    value: string
}

export interface IProductSuggestionLog {
    productSuggestionLogId: number
    selectedProductId: string
    updateby: string
}
