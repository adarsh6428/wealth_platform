import { LabelWithValue } from 'src/utilities'

export interface IDynamicDropdown extends IGenericInsuranceField {
    level: number
    isPTDependent: boolean
}
export interface IGenericInsuranceField {
    fieldType: string
    id: string
    label: string
    options?: LabelWithValue<string | number>[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange?: (event: any) => void
    disabled?: boolean
    hidden?: boolean
    tooltip?: string
}

export interface IFundsTableData {
    title: string
    headers: {
        field: string
        headerName: string
    }[]
    data: {
        id: number
        fundName: string
        fundAllocationId: string
        fundUIN: string
    }[]
}

export interface IQuotationDetails {
    quotationdetailList: QuotationdetailList[]
    quotationidmappingList: unknown[]
}
export interface QuotationdetailList {
    id: number
    quotationid: string
    customerid: string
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
    userid: string
    status: string
    updatedate: Date
    createdby: string
    createddate: string
    isdeleted: boolean
    updatedby: string
    schemecode: unknown
    referenceid: string
    premiumtocollect: number
    prodschemename: unknown
    clientcode: unknown
}
