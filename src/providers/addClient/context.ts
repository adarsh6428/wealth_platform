import { createContext, useContext } from 'react'
import { IFormStepperProps } from 'src/components'
import { Nullable } from 'src/utilities'

export interface IClientInfo {
    title: string
    aadhaarCardNumber: string
    panCardNumber: string
    firstName: string
    middleName: string
    lastName: string
    fullName: string
    emailId: string
    mobileNo: number
    gender: string
    permanentCommonAddressSame: boolean
    dob: Date
    addresses: {
        id: string
        type: 'permanent' | 'communication'
        label: string
        addressline1: string
        addressline2: string
        addressline3: string
        addressline4: string
        addressline5: string
        cityname: string
        statename: string
        pinCode: string
        isactive: boolean
        isdeleted: boolean
        deletedon: number
        addedon: number
        updatedon: number
    }[]
    docs: {
        id: string
        type: string
        subtype: string
        isactive: boolean
        isdeleted: boolean
        deletedOn: number
        addedon: number
        updatedon: number
        metadata: {
            additionalProp1: string
            additionalProp2: string
            additionalProp3: string
        }
        artifacts: {
            id: string
            path: string
            label: string
            isOcrchecked: boolean
            isdeleted: boolean
            deletedon: number
            addedon: number
        }[]
    }[]
}
export enum EAddClientSteps {
    kyc = 'kyc',
    addDetail = 'addDetail',
    addDoc = 'addDoc',
    declaration = 'declaration',
    userCreated = 'userCreated',
}
export interface IAddLeadContext {
    isAddClientOpen: boolean
    setIsAddClientOpen: React.Dispatch<React.SetStateAction<boolean>>
    activeStep: EAddClientSteps
    setActiveStep: (step: EAddClientSteps) => void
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
    setIsSkippingKyc: React.Dispatch<React.SetStateAction<boolean>>
}
export const AddClientContext = createContext<IAddLeadContext>({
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
    setIsSkippingKyc: () => {},
})
export const useAddClientContext = () => useContext(AddClientContext)
