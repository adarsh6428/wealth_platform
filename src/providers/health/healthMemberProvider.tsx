import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { EHealthInsuranceMemberSteps, HealthInsuranceMemberContext } from '.'

export const HealthMemberProvider: React.FC = () => {
    const [activeStep, setActiveStep] = useState<EHealthInsuranceMemberSteps>(
        EHealthInsuranceMemberSteps.insureMember
    )

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep,
        }),
        [activeStep]
    )
    return (
        <HealthInsuranceMemberContext.Provider value={value}>
            <Outlet />
        </HealthInsuranceMemberContext.Provider>
    )
}
