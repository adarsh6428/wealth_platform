import { useState } from 'react'

export enum EAddLifeSteps {
    LifeStage = 'Life Stage',
    goalSelection = 'Goal Selection',
    goalDetails = 'Goal Details',
    riskProfile = 'Risk Profile',
}
export const AddLifeStageStep = [
    { id: EAddLifeSteps.LifeStage, label: 'Life Stage' },
    { id: EAddLifeSteps.goalSelection, label: 'Goal Selection' },
    { id: EAddLifeSteps.goalDetails, label: 'Goal Details' },
    { id: EAddLifeSteps.riskProfile, label: 'Risk Profile' },
]
export function useAddLife() {
    const [openDialog, setOpenDialog] = useState<boolean>(true)
    const [activeStep, setActiveStep] = useState<EAddLifeSteps>(
        EAddLifeSteps.LifeStage
    )

    return {
        openDialog,
        setOpenDialog,
        activeStep,
        setActiveStep,
    }
}
