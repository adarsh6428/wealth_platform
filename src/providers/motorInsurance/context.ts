import { SetStateAction, createContext, useContext } from 'react'
import { Nullable } from 'src/utilities'

export interface IMotorInsuranceContext {
    insuranceType: string
    setInsuranceType: React.Dispatch<SetStateAction<string>>
    addOnsFeature: string[]
    handleCheckboxChange: (title: string) => void
    vehicleData: {
        make: Nullable<string>
        model: Nullable<string>
        fueltype: Nullable<string>
        vehicleid: Nullable<string>
        rtoname: Nullable<string>
        rtocode: Nullable<string>
        previousPolicyStatus: Nullable<string>
        claimsInPreviousPolicy: Nullable<string>
        policyExpireDate: Nullable<string>
    }
    setVehicleData: React.Dispatch<
        SetStateAction<{
            make: Nullable<string>
            model: Nullable<string>
            fueltype: Nullable<string>
            vehicleid: Nullable<string>
            rtoname: Nullable<string>
            rtocode: Nullable<string>
            previousPolicyStatus: Nullable<string>
            claimsInPreviousPolicy: Nullable<string>
            policyExpireDate: Nullable<string>
        }>
    >
}

const initialMotorContext: IMotorInsuranceContext = {
    insuranceType: '',
    setInsuranceType: () => {},
    addOnsFeature: [],
    handleCheckboxChange: () => {},
    vehicleData: {
        make: null,
        model: null,
        fueltype: null,
        vehicleid: null,
        rtoname: null,
        rtocode: null,
        previousPolicyStatus: null,
        claimsInPreviousPolicy: null,
        policyExpireDate: null,
    },
    setVehicleData: () => {},
}

export const MotorInsuranceContext =
    createContext<IMotorInsuranceContext>(initialMotorContext)
export const useMotorInsuranceContext = () => useContext(MotorInsuranceContext)
