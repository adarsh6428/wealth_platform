import { useCallback, useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { HealthContext, HealthInsuranceSteps } from './context'

export const HealthProvider: React.FC = () => {
    const [activeStep, setActiveStep] = useState<HealthInsuranceSteps>(
        HealthInsuranceSteps.offersList
    )

    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])

    const handleCheckboxChange = useCallback(
        (title: string) => {
            if (selectedFeatures.includes(title)) {
                setSelectedFeatures((prevSelected) =>
                    prevSelected.filter((feature) => feature !== title)
                )
            } else {
                setSelectedFeatures((prevSelected) => [...prevSelected, title])
            }
        },
        [selectedFeatures]
    )

    const value = useMemo(
        () => ({
            activeStep,
            setActiveStep,
            selectedFeatures,
            handleCheckboxChange,
        }),
        [activeStep, selectedFeatures, handleCheckboxChange]
    )
    return (
        <HealthContext.Provider value={value}>
            <Outlet />
        </HealthContext.Provider>
    )
}
