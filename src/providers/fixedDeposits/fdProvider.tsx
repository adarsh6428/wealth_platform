import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { EFixedDepositSteps, FixedDepositContext } from './context'

export const FixedDepositProvider: React.FC = () => {
    const [activeStep, setActiveStep] = useState<EFixedDepositSteps>(
        EFixedDepositSteps.nomineeDetails
    )

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep,
        }),
        [activeStep]
    )
    return (
        <FixedDepositContext.Provider value={value}>
            <Outlet />
        </FixedDepositContext.Provider>
    )
}
