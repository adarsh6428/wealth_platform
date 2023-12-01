import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { ELifeInsuranceSteps, LifeInsuranceContext } from '.'

export const LifeInsuranceProvider: React.FC = () => {
    const [activeStep, setActiveStep] = useState<ELifeInsuranceSteps>(
        ELifeInsuranceSteps.personalInfo
    )

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep,
        }),
        [activeStep]
    )
    return (
        <LifeInsuranceContext.Provider value={value}>
            <Outlet />
        </LifeInsuranceContext.Provider>
    )
}
