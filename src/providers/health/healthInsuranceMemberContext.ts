import { createContext, useContext } from 'react'

export enum EHealthInsuranceMemberSteps {
    insureMember = 'Member to Insure',
    otherDetails = 'Other Details',
}

export interface IHealthInsuranceMember {
    activeStep: EHealthInsuranceMemberSteps
    setActiveStep: (step: EHealthInsuranceMemberSteps) => void
}

const initialHealthInsuranceMemberSteps: IHealthInsuranceMember = {
    activeStep: EHealthInsuranceMemberSteps.insureMember,
    setActiveStep: () => {},
}

export const HealthInsuranceMemberContext =
    createContext<IHealthInsuranceMember>(initialHealthInsuranceMemberSteps)
export const useHealthInsuranceMemberContext = () =>
    useContext(HealthInsuranceMemberContext)
