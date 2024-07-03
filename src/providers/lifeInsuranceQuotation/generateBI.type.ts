import { Nullable } from 'src/utilities'

export interface IGenerateBI {
    status: string
    step: string
    message: string
    inputValidationStatus: InputValidationStatus[]
    biJson: null
    biJson2: null
    biJsonCustom: null
    transactionId: number
    quotationId: string
    choicE_QUOTEID: string
    productCode: null
    pdfurl: null
    pdfData: null
    dataBytes: null
    inputJson: string
    quotationData: Nullable<{ key: string; value: string }[]>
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
    ipKeyword: unknown[]
    ipKwMessage: unknown[]
    errorMessage: ErrorMessage[]
    wopProducts: unknown[]
    reverseCalcInput: number
    pt: number
    ppt: number
}

export interface ErrorMessage {
    key: string
    value: string
}

//* This interface is not quite correct, please refer the response before using
export interface IBIValuesByQuotaionId {
    quotationdetailList: {
        id: number
        quotationid: string
        customerid: Nullable<string | number>
        productid: number
        parentproductid: number
        mode: string
        pt: number
        ppt: number
        coveramount: number
        netpremium: number
        tax: number
        grosspremium: number
        partnerquoteid: string
        inputstring: string
        outputstring: string
        lob: string
        userid: Nullable<string | number>
        status: string
        updatedate: Nullable<string | number>
        createdby: Nullable<string | number>
        createddate: string
        isdeleted: boolean
        updatedby: Nullable<string | number>
        schemecode: Nullable<string | number>
        referenceid: Nullable<string | number>
        premiumtocollect: Nullable<string | number>
        prodschemename: Nullable<string | number>
    }[]
}
