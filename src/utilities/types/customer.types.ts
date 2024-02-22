/* eslint-disable @typescript-eslint/no-explicit-any */
import { Nullable } from '.'

export interface ICustomer {
    title: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    emailId: string
    mobileNo: string
    panNumber: string
    aadharNumber: string
    dob: string
    gender: string
    countryCode: string
    smokingStatus: boolean
    assignedTo: string
    occupation: string
    taxStatus: string
    parentCustomerId: string
    parentRelationship: string
    phoneNoBelongsTo: string
    emailBelongsTo: string
    countryOfResidence: string
    customerId: string
    fnaScore: number
    fnaPercentCompletion: number
    customerAddresses: CustomerAddress[]
    bankDetails: BankDetail[]
}

interface CustomerAddress {
    addressType: string
    addressLine1: string
    addressLine2: string
    addressLine3: string
    addressLine4: string
    addressLine5: string
    cityName: string
    stateName: string
    status: boolean
    countryName: string
    pinCode: string
    customerAddressId: number
}

interface BankDetail {
    accountType: string
    accHoldername: string
    bankAccountNo: string
    ifscCode: string
    micrCode: string
    branchCode: string
    bankName: string
    isPrimary: boolean
    branchAddress: string
    branchPin: string
    branchCountry: string
    branchState: string
    branchCity: string
    branchEmail: string
    preferredCommunicationMode: string
    customerBankdetailsId: number
    customerId: string
}

// new interface for all client info

export interface ICustomerAllDetails {
    fnaScore: number
    fnaPercentCompletion: number
    customerAddresses: CustomerAddress[]
    bankDetails: BankDetail[]
    docDetails: IDocDetail[]
    customerFna: ICustomerFna
    customerFamily: Nullable<string>
    addedOn: string
    title: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    emailId: string
    mobileNo: string
    panNumber: string
    aadharNumber: string
    dob: string
    gender: string
    countryCode: string
    smokingStatus: boolean
    assignedTo: Nullable<string>
    occupation: string
    taxStatus: string
    parentCustomerId: Nullable<string>
    parentRelationship: Nullable<string>
    phoneNoBelongsTo: string
    emailBelongsTo: string
    countryOfResidence: Nullable<string>
    customerId: string
    custFnaScore: Nullable<number>
    custFnaPercentComp: Nullable<number>
    addedUpdatedBy: Nullable<string>
}

export interface IBankDetail {
    customerBankdetailsId: number
    customerId: string
    accType: string
    accHoldername: string
    bankAccountNo: string
    ifscCode: string
    micrCode: Nullable<string>
    branchCode: string
    bankName: string
    isPrimary: boolean
    branchAddress: Nullable<string>
    branchPin: Nullable<string>
    branchCountry: Nullable<string>
    branchState: Nullable<string>
    branchCity: Nullable<string>
    branchEmail: Nullable<string>
    preferredCommunicationMode: string
}

export interface ICustomerAddress {
    customerAddressId: number
    addressType: string
    addressLine1: string
    addressLine2: string
    addressLine3: string
    addressLine4: string
    addressLine5: string
    cityName: string
    stateName: string
    status: boolean
    countryName: string
    pinCode: string
    createdBy: Nullable<string>
}

export interface ICustomerFna {
    custFNAList: CustFNAList[]
    custFnaScore: number
    custFnaComplPercent: number
}

export interface CustFNAList {
    fnaId: string
    input: string
    output: string
    score: number
}

export interface IDocDetail {
    custDocId: number
    customerId: string
    shortname: string
    docName: string
    type: string
    label: string
    isocrchecked: boolean
    persontype: Nullable<string>
    extension: Nullable<string>
    docpath: string
    addeddate: string
    subTypeDisplay: string
}

export interface IFamilyDetails {
    familytype: string
    bseregistrationid: string
    familydetails: FamilyInfo
}

export interface FamilyInfo {
    fnaScore: Nullable<number>
    fnaPercentCompletion: Nullable<number>
    customerAddresses: CustomerAddress[]
    bankDetails: BankDetail[]
    docDetails: IDocDetail[] | null
    customerFna: Nullable<number>
    customerFamily: any[]
    isCommunicationAddSame: null | boolean
    title: string
    firstName: string
    lastName: string
    middleName: string
    fullName: string
    emailId: string
    mobileNo: string
    panNumber: string
    aadharNumber: string
    dob: string
    gender: string
    countryCode: string
    smokingStatus: boolean
    assignedTo: Nullable<string>
    occupation: string
    taxStatus: string
    parentCustomerId: string
    parentRelationship: string
    phoneNoBelongsTo: string
    emailBelongsTo: string
    countryOfResidence: string
    customerId: string
    custFnaScore: Nullable<number>
    custFnaPercentComp: Nullable<number>
    addedUpdatedBy: Nullable<string>
}

export interface FamilyBankDetail {
    customerBankdetailsId: number
    customerId: string
    accType: string
    accHoldername: string
    bankAccountNo: string
    ifscCode: string
    micrCode: Nullable<string>
    branchCode: Nullable<string>
    bankName: string
    isPrimary: boolean
    branchAddress: string
    branchPin: string
    branchCountry: string
    branchState: string
    branchCity: string
    branchEmail: string
    preferredCommunicationMode: string
}
