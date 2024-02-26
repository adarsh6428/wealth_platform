import { Nullable } from '.'

export enum ESmokingStatus {
    nonSmoker = 'non-smoker',
    smoker = 'smoker',
}

export interface IAddDetailForm {
    smokingStatus: string
    phone: string
    email: string
    bankAccountHolder: string
    bankAccountNumber: string
    bankIfscCode: string
}
export interface IKYCForm {
    panCardNumber?: string
    panNotAvailable: boolean
    aadhaarNumber: string
    consentForKyc: boolean
}

export interface ISummaryDetails {
    clientAadhar: Nullable<string>
    clientPan: Nullable<string>
    clientName: Nullable<string>
    clientDob: Nullable<string>
    clientAddress: Nullable<string>
    addressConfirmation: boolean
    gender: Nullable<string>
}

export interface ICheckOtp {
    otp: string
}

export interface IUploadFinalDocs {
    customerId: Nullable<string>
    artifacts: IArtifacts[]
}
export interface IArtifacts {
    id: number
    type: string[]
    subtypedisplay: string
    subtypevalue: string
    journeyapplicable: string
    ismandatory: boolean
    doclabel?: 'both'
    docpath?: string
    userDocId?: number
}
export interface IUploadedDocs {
    customerId: Nullable<string>
    artifacts?: {
        imagefile: string
        type: string[]
        subtype: string
        label: string
        isOcrchecked: boolean
        contentyype: string
        custDocID?: number
    }[]
}
export interface ISendUploadedDocs {
    customerId?: Nullable<string>
    userId?: Nullable<string>
    artifacts?: {
        custDocID?: number
        imagefile: string
        type: string
        subtype: string
        label: string
        isOcrchecked: boolean
        contentyype: string
    }[]
}
