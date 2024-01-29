import { useState } from 'react'

export enum EAddAgentSteps {
    kyc = 'kyc',
    addBankAccounts = 'bankDetails',
    aboutYou = 'MoreAboutYou',
    declaration = 'declaration',
}
export const addAgentSteps = [
    { id: EAddAgentSteps.kyc, label: 'KYC' },
    { id: EAddAgentSteps.addBankAccounts, label: 'Bank Account Details' },
    { id: EAddAgentSteps.aboutYou, label: 'More About You' },
]
export function useAddAgent() {
    const [openDialog, setOpenDialog] = useState<boolean>(true)
    const [activeStep, setActiveStep] = useState<EAddAgentSteps>(
        EAddAgentSteps.kyc
    )

    return {
        openDialog,
        setOpenDialog,
        activeStep,
        setActiveStep,
    }
}
