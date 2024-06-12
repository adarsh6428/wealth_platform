import { useCallback, useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Nullable } from 'src/utilities'
import { MotorInsuranceContext } from '.'

export const MotorInsuranceProvider: React.FC = () => {
    const [insuranceType, setInsuranceType] = useState<string>('')

    const [addOnsFeature, setAddOnsFeature] = useState<string[]>([])
    const [vehicleData, setVehicleData] = useState<{
        make: Nullable<string>
        model: Nullable<string>
        fueltype: Nullable<string>
        rtoname: Nullable<string>
        rtocode: Nullable<string>
        previousPolicyStatus: Nullable<string>
        claimsInPreviousPolicy: Nullable<string>
        policyExpireDate: Nullable<string>
    }>({
        make: null,
        model: null,
        fueltype: null,
        rtoname: null,
        rtocode: null,
        previousPolicyStatus: null,
        claimsInPreviousPolicy: null,
        policyExpireDate: null,
    })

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
            vehicleData,
            setVehicleData,
        }),
        [
            addOnsFeature,
            handleCheckboxChange,
            insuranceType,
            vehicleData,
            setVehicleData,
        ]
    )

    return (
        <MotorInsuranceContext.Provider value={value}>
            <Outlet />
        </MotorInsuranceContext.Provider>
    )
}
