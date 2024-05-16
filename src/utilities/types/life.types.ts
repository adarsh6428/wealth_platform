import { Nullable } from './generic.types'

export interface ISaveApplication {
    id: number
    proposaluniqueid: Nullable<string>
    quotationid: string
    customerid: Nullable<string>
    partnerappno: string
    partnerstatus: string
    ispaymentdone: number
    ispivcdone: number
    ispfsubmitted: number
    isdocumentuploaded: number
    isspapproved: number
    isotpverified: number
    ismedicalappt: number
    isjourneycompleted: number
    isonlinemandatedone: number
    agentid: Nullable<string>
    status: string
    updatedate: null
    createdby: null
    createddate: string
    updatedby: null
    isdeleted: boolean
}
