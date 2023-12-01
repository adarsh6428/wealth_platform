import { useState } from 'react'

export enum EAddClientSteps {
    kyc = 'kyc',
    addDetail = 'addDetail',
    addDoc = 'addDoc',
    declaration = 'declaration',
}
export const addClinetSteps = [
    { id: EAddClientSteps.kyc, label: 'KYC' },
    { id: EAddClientSteps.addDetail, label: 'Add. Details' },
    { id: EAddClientSteps.addDoc, label: 'Add. Docs' },
    { id: EAddClientSteps.declaration, label: 'Declarations' },
]
export function useAddClient() {
    const [openDialog, setOpenDialog] = useState<boolean>(true)
    const [activeStep, setActiveStep] = useState<EAddClientSteps>(
        EAddClientSteps.kyc
    )
    // console.log(activeStep)

    return {
        openDialog,
        setOpenDialog,
        activeStep,
        setActiveStep,
    }
}
