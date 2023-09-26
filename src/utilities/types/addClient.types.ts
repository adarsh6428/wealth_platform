import { Nullable } from '.'

export enum ESmokingStatus {
    nonSmoker = 'non-smoker',
    smoker = 'smoker',
}

export interface IAddDetailForm {
    smokingStatus: Nullable<ESmokingStatus>
    phone: string
    email: string
    bankAccountHolder: string
    bankAccountNumber: string
    bankIfscCode: string
}
export interface IKYCForm {
    panNumber?: string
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
