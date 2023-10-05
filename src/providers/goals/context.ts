import { createContext, useContext } from 'react'
import { Nullable } from 'src/utilities'

export interface IGoalsContext {
    selectedGoalValues: string[]
    selectedLifeStage: Nullable<string>
    selectedOption: string
    error: string
    car: number
    setSelectedGoalValues: React.Dispatch<React.SetStateAction<string[]>>
    setSelectedLifeStage: React.Dispatch<React.SetStateAction<Nullable<string>>>
    setSelectedOption: React.Dispatch<React.SetStateAction<string>>
    setError: React.Dispatch<React.SetStateAction<string>>
    setcar: React.Dispatch<React.SetStateAction<number>>
    handleCarChange: (car: number) => void
}

export const GoalsContext = createContext<IGoalsContext>({
    selectedGoalValues: [],
    selectedLifeStage: null,
    setSelectedLifeStage() {},
    selectedOption: '',
    error: '',
    setSelectedGoalValues() {},
    setSelectedOption() {},
    setError() {},
    car: 0,
    setcar() {},
    handleCarChange() {},
})
export const useGoalsContext = () => useContext(GoalsContext)
