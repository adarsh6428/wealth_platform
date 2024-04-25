import { createContext, useContext } from 'react'

export enum EFixedDepositSteps {
    nomineeDetails = 'Nominee Details',
    otherInstructions = 'Other Instructions',
}

export interface IFDContext {
    activeStep: EFixedDepositSteps
    setActiveStep: (step: EFixedDepositSteps) => void
}

const initialFDContext: IFDContext = {
    activeStep: EFixedDepositSteps.nomineeDetails,
    setActiveStep: () => {},
}

export const FixedDepositContext = createContext<IFDContext>(initialFDContext)
export const useFixedDepositContext = () => useContext(FixedDepositContext)
