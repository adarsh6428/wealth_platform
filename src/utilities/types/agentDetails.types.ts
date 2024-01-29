import { Nullable } from '.'

export interface IagentDetails {
    userId: string
    firstName: string
    lastName: string
    confidenceScore: string
    mobileNumber: string
    emailId: string
    irdaCertificateCode: null | string
    panNumber: null | string
    source: null | string
    pswdexpireson: null | string
    mpin: null | string
    deviceid: null | string
    version: null | string
    platform: null | string
    password: null | string
    lastlogouttime: null | string
    lastlogintime: null | string
    islogin: null | string
    createdon: null | string
    createdby: null | string
    updatedon: null | string
    updatedby: null | string
    activesessionid: null | string
    stagecode: string
    statuscode: string
    aadharNo: null | string
    dob: null | string
    gender: null | string
    description: null | string
    userPlatFormRole: string
    userRole: null | string
    roleName: null | string
    stageName: null | string
    userAddresses: UserAddress[]
    userBankdetails: UserBankDetail[]
    userDocs: UserDoc[]
}

export interface UserAddress {
    userAddressId: number
    userId: string
    addressType: string
    addressline1: string
    addressline2: string
    addressline3: string
    addressline4: string
    addressline5: string
    cityname: string
    statename: string
    countryname: string
    pincode: string
    status?: boolean
    addedOn: string
    updatedOn: null | string
}

export interface UserBankDetail {
    bankdetailsId: number
    userId: string
    bankname: string
    bankaccountno: string
    accHoldername: string
    ifscCode: string
    accType: string
    micrCode: string
    branchCode: string
    status: string
    isprimary: boolean
    isdeleted: boolean
    addedOn: string
    updatedOn: string
    deletedOn?: null | string
    branchAddress: string
    branchPin: string
    branchCountry: string
    branchState: string
    branchCity: string
    branchEmail: string
    preferredCommunicationmode: string
}

export interface UserDoc {
    id: string
    userDocId: number
    userId: string
    shortname: string
    docName: string
    type: string
    label?: null | string
    isocrchecked?: null | string
    persontype?: null | string
    extension?: null | string
    docpath: string
    addeddate: string
}

export interface IDocs {
    userDocId?: number
    userId?: string
    shortname?: string
    docName?: string
    type?: string[]
    label?: string
    isocrchecked?: boolean
    persontype?: Nullable<string>
    extension?: Nullable<string>
    addeddate?: string
    subTypeDisplay?: string
    customer?: Nullable<string>

    id?: number
    subtypedisplay?: string
    subtypevalue?: string
    journeyapplicable?: string
    docpath?: string
}
