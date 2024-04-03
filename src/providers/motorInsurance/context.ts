import { SetStateAction, createContext, useContext } from 'react'

export interface IMotorInsuranceContext {
    insuranceType: string
    setInsuranceType: React.Dispatch<SetStateAction<string>>
    addOnsFeature: string[]
    handleCheckboxChange: (title: string) => void
}

const initialMotorContext: IMotorInsuranceContext = {
    insuranceType: '',
    setInsuranceType: () => {},
    addOnsFeature: [],
    handleCheckboxChange: () => {},
}

export const MotorInsuranceContext =
    createContext<IMotorInsuranceContext>(initialMotorContext)
export const useMotorInsuranceContext = () => useContext(MotorInsuranceContext)
