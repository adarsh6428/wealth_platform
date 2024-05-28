import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'
import { IFormStepperProps } from 'src/components'
import { IArtifacts, Nullable } from 'src/utilities'
import { addClientCallBack, forwardActionCallback } from '.'

interface IPanDetails {
    title: string
    fullName: string
    firstName: string
    middleName: string
    lastName: string
    mobileNo: string
    emailId: string
    panNumber: string
    aadharNumber: string
    dob: string
    gender: string
    fatherName: null | string
    status: string
    issueDate: null | string
    aadhaarMatch: boolean
    aadhaarLinked: boolean
    panDetails: null
}

export interface IClientInfo {
    Customertype?: 'Prospect' | 'Lead' | 'Customer'
    aadhaarLinked?: boolean
    aadhaarMatch?: boolean
    customerId?: string
    fullName: string
    title: string
    aadharNumber: string
    panNumber: string
    firstName: string
    lastName: string
    middleName: string
    emailId: string
    mobileNo: number
    isCommunicationAddSame: boolean
    countryCode?: string
    smokingStatus?: boolean
    gender?: string
    dob: Date
    kycType?: string
    cKycNumber?: string
    countryOfResidence?: string
    Address?: string
    occupation?: string
    taxStatus?: string
    phoneNoBelongsTo?: string
    emailBelongsTo?: string
    panDetails: IPanDetails
    parentRelationship?: string
    customerFamily?: string
    addedOn?: string
    addedByName?: string
    customerAddresses?: {
        addressType: string
        addressLine1: string
        addressLine2: string
        addressLine3?: string
        addressLine4?: string
        addressLine5?: string
        cityName: string
        stateName: string
        pinCode: string
        status?: boolean
        customerAddressId?: number
        countryName: string
    }[]
    userAddresses?: {
        addressType: string
        addressLine1: string
        addressLine2: string
        addressLine3?: string
        addressLine4?: string
        addressLine5?: string
        cityName: string
        stateName: string
        pinCode: string
        status?: boolean
        userAddressId?: number
        countryName: string
        customerAddressId?: string
    }[]
    requiredDocs: {
        id: number
        type: string
        subtypedisplay: string
        subtypevalue: string
        ismandatory: boolean
        journeyapplicable: string
    }[]
    docs: {
        userDocId?: number
        userId?: string
        custDocId?: number
        customerId?: string
        shortname: string
        docName: string
        type: string
        label: string
        isocrchecked: boolean
        persontype: Nullable<string>
        extension: Nullable<string>
        docpath: string
        addeddate: string
        subTypeDisplay?: string
        customer?: Nullable<string>
    }[]
}

export interface IErrors {
    isError: boolean
    errorMessage: string
    errors: string[][]
}

export enum EAddClientSteps {
    kyc = 'kyc',
    personalDetails = 'Personal Details',
    addDoc = 'addDoc',
    addBankAccounts = 'addBankAccounts',
    userCreated = 'userCreated',
}
export interface IAddLeadContext {
    userType: 'agent' | 'client'
    isAddClientOpen: boolean
    isStepperNextDisable: boolean
    setIsAddClientOpen: React.Dispatch<React.SetStateAction<boolean>>
    activeStep: EAddClientSteps
    setActiveStep: (
        step: EAddClientSteps,
        additionalParams?: Record<string, string>
    ) => void
    clientData: Nullable<IClientInfo>
    setClientData: React.Dispatch<React.SetStateAction<Nullable<IClientInfo>>>
    updateFormStepState: (
        step: EAddClientSteps,
        state: IFormStepperProps<EAddClientSteps>['steps'][number]['state']
    ) => void
    setUploadedDocuments: (label: string, doc: string) => void
    formSteps: IFormStepperProps<EAddClientSteps>['steps']
    documentUrl: object[]
    isSkippingKyc: boolean
    setIsSkippingKyc: (isKYCSkip: boolean) => void
    apiError: IErrors
    setApiError: React.Dispatch<React.SetStateAction<IErrors>>
    updateErrorMessage: (message: string) => void
    updateErrors: (errors: string[][]) => void
    isDeclarationsOpen: boolean
    setIsDeclarationsOpen: React.Dispatch<React.SetStateAction<boolean>>
    setIsStepperNextDisable: React.Dispatch<React.SetStateAction<boolean>>
    addClientSuccess: addClientCallBack
    setAddClientSuccess: React.Dispatch<React.SetStateAction<addClientCallBack>>
    reset: () => void
    forwardAction: forwardActionCallback
    requiredDocsFormat: IArtifacts[] | undefined
    setForwardAction: React.Dispatch<
        React.SetStateAction<forwardActionCallback>
    >
    profilePhoto: string
    resetToKyc: () => void
    getCustomer?: Pick<UseQueryResult, 'isSuccess' | 'isLoading'>
}
export const AddClientContext = createContext<IAddLeadContext>({
    userType: 'client',
    activeStep: EAddClientSteps.kyc,
    setActiveStep: () => {},
    isAddClientOpen: false,
    setIsAddClientOpen: () => {},
    updateFormStepState: () => {},
    formSteps: [],
    clientData: null,
    setClientData: () => {},
    setUploadedDocuments: () => {},
    documentUrl: [{}],
    isSkippingKyc: false,
    isStepperNextDisable: false,
    setIsSkippingKyc: () => {},
    apiError: {
        isError: false,
        errorMessage: '',
        errors: [],
    },

    setApiError: () => {},
    updateErrorMessage: () => {},
    updateErrors: () => {},
    isDeclarationsOpen: false,
    setIsDeclarationsOpen: () => {},
    setIsStepperNextDisable: () => {},
    addClientSuccess: { callback: null },
    setAddClientSuccess: () => {},
    reset: () => {},
    forwardAction: { callback: () => {} },
    setForwardAction: () => {},
    requiredDocsFormat: [],
    profilePhoto: '',
    resetToKyc: () => {},
})
export const useAddClientContext = () => useContext(AddClientContext)
