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
    quotationidmappingList: IQuotationidMappingList[]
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
    prodschemename: string
    clientcode: unknown
}

export interface IQuotationidMappingList {
    id: number
    proposaluniqueid: string
    quotationid: string
    customerid: string
    partnerappno: string
    partnerstatus: string
    ispaymentdone: string
    ispivcdone: string
    ispfsubmitted: string
    isdocumentuploaded: string
    isspapproved: string
    isotpverified: string
    ismedicalappt: string
    isjourneycompleted: string
    isonlinemandatedone: string
    agentid: string
    status: string
    updatedate: string | null
    createdby: string
    createddate: string
    updatedby: string | null
    isdeleted: boolean
    clientcode: string | null
}
