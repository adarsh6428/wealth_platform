import { createContext, useContext } from 'react'
import { IFormStepperProps } from 'src/components'
import { IUploadedDocs, Nullable, UserDoc } from 'src/utilities'
import { addAgentCallBack, forwardActionCallback } from '.'

export interface IAgentInfo {
    customerId?: string
    fullname: string
    title: string
    assignedTo: string
    aadharNo: string
    panNumber: string
    firstName: string
    lastName: string
    middleName: string
    emailId: string
    mobileNo: string
    mobileNumber: string
    iscommunicationaddsame: boolean
    isnamematchwithkyc: boolean
    ismobilematchwithkyc: boolean
    countryCode?: string
    smokingStatus?: boolean
    gender?: string
    dob: Date
    kycType?: string
    cKycNumber?: string
    Address?: string
    occupation?: string
    taxStatus?: string
    phoneNoBelongsTo?: string
    emailBelongsTo?: string
    arn: string
    euin: string
    education: string
    iskyc: boolean
    channelid: 1 | 2
    userRole: string
    roleName?: string
    userId?: string
    stagecode?: string
    statuscode?: string
    panstatus?: string
    issuedate?: string
    aadharlinked?: boolean
    aadharmatch?: boolean
    userDocs: UserDoc[]
    userAddresses?: {
        addressType: string
        addressline1: string
        addressline2: string
        addressline3?: string
        addressline4?: string
        addressline5?: string
        cityname: string
        statename: string
        pincode: string
        status?: boolean
        userAddressId?: number
        countryname: string
    }[]
    requiredDocs: {
        id: number
        type: string
        subtypedisplay: string
        subtypevalue: string
        journeyapplicable: string
    }[]
    docs: {
        userDocId?: number
        userId?: string
        // custDocId?: number
        // customerId?: string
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

export enum EAddAgentSteps {
    kyc = 'kyc',
    addBankAccounts = 'addBankAccounts',
    aboutYou = 'MoreAboutYou',
}
export interface IAddLeadContext {
    userType: 'agent' | 'client'
    isAddAgentOpen: boolean
    setIsAddAgentOpen: React.Dispatch<React.SetStateAction<boolean>>
    activeStep: EAddAgentSteps
    setActiveStep: (
        step: EAddAgentSteps,
        additionalParams?: Record<string, string>
    ) => void
    AgentData: Nullable<IAgentInfo>
    setAgentData: React.Dispatch<React.SetStateAction<Nullable<IAgentInfo>>>
    AgentManagerData: Nullable<IAgentInfo>
    setAgentManagerData: React.Dispatch<
        React.SetStateAction<Nullable<IAgentInfo>>
    >
    updateFormStepState: (
        step: EAddAgentSteps,
        state: IFormStepperProps<EAddAgentSteps>['steps'][number]['state']
    ) => void
    setUploadedDocuments: (label: string, doc: string) => void
    formSteps: IFormStepperProps<EAddAgentSteps>['steps']
    documentUrl: object[]
    apiError: IErrors
    setApiError: React.Dispatch<React.SetStateAction<IErrors>>
    updateErrorMessage: (message: string) => void
    updateErrors: (errors: string[][]) => void
    isDeclarationsOpen: boolean
    setIsDeclarationsOpen: React.Dispatch<React.SetStateAction<boolean>>
    addAgentSuccess: addAgentCallBack
    setAddAgentSuccess: React.Dispatch<React.SetStateAction<addAgentCallBack>>
    reset: () => void
    forwardAction: forwardActionCallback
    setForwardAction: React.Dispatch<
        React.SetStateAction<forwardActionCallback>
    >
    uploadedDocs: Nullable<IUploadedDocs>
    setUploadedDocs: React.Dispatch<
        React.SetStateAction<Nullable<IUploadedDocs>>
    >
}
export const AddAgentContext = createContext<IAddLeadContext>({
    userType: 'agent',
    activeStep: EAddAgentSteps.kyc,
    setActiveStep: () => {},
    isAddAgentOpen: false,
    setIsAddAgentOpen: () => {},
    updateFormStepState: () => {},
    formSteps: [],
    AgentData: null,
    setAgentData: () => {},
    AgentManagerData: null,
    setAgentManagerData: () => {},
    setUploadedDocuments: () => {},
    documentUrl: [{}],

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
    addAgentSuccess: { callback: (data: IAddLeadContext['AgentData']) => {} },
    setAddAgentSuccess: () => {},
    reset: () => {},
    forwardAction: { callback: () => {} },
    setForwardAction: () => {},
    uploadedDocs: null,
    setUploadedDocs: () => {},
})
export const useAddAgentContext = () => useContext(AddAgentContext)
