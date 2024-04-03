import { useCallback, useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { MotorInsuranceContext } from '.'

export const MotorInsuranceProvider: React.FC = () => {
    const [insuranceType, setInsuranceType] = useState<string>('')

    const [addOnsFeature, setAddOnsFeature] = useState<string[]>([])

    const handleCheckboxChange = useCallback(
        (title: string) => {
            if (addOnsFeature.includes(title)) {
                setAddOnsFeature((prevSelected) =>
                    prevSelected.filter((feature) => feature !== title)
                )
            } else {
                setAddOnsFeature((prevSelected) => [...prevSelected, title])
            }
        },
        [addOnsFeature]
    )

    const value = useMemo(
        () => ({
            insuranceType,
            setInsuranceType,
            addOnsFeature,
            handleCheckboxChange,
        }),
        [addOnsFeature, handleCheckboxChange, insuranceType]
    )
    return (
        <MotorInsuranceContext.Provider value={value}>
            <Outlet />
        </MotorInsuranceContext.Provider>
    )
}
