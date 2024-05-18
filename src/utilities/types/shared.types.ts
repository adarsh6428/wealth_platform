import { Nullable } from '.'

export interface ISendMessagePayload {
    messagetype: string
    uniqueid: string
    messagecategory: Nullable<string>
    messagebody: Nullable<string>
    ipaddress: string
    receiveremail: Nullable<string>
    receivernumber: Nullable<string>
    bseClientCode: string
    validTime: Nullable<string>
    lstKeyword: Nullable<LstKeyword[]>
}

interface LstKeyword {
    key: string
    value: string
}
