import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { HealthContext, HealthInsuranceSteps } from './context'

export const HealthProvider: React.FC = () => {
    const [activeStep, setActiveStep] = useState<HealthInsuranceSteps>(
        HealthInsuranceSteps.offersList
    )

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep,
        }),
        [activeStep, setActiveStep]
    )
    return (
        <HealthContext.Provider value={value}>
            <Outlet />
        </HealthContext.Provider>
    )
}
