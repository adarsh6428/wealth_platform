import { FC, PropsWithChildren, useMemo, useState } from 'react'
import { GoalsContext, IGoalsContext } from '.'

type Nullable<T> = T | null
export const GoalsProvider: FC<PropsWithChildren> = ({ children }) => {
    const [selectedLifeStage, setSelectedLifeStage] =
        useState<Nullable<string>>(null)
    const [selectedGoalValues, setSelectedGoalValues] = useState<string[]>([])
    const [selectedOption, setSelectedOption] = useState<string>('')
    const [error, setError] = useState<string>('')
    const [car, setcar] = useState<number>(0)
    const handleCarChange = (car: number) => {
        setcar(car)
    }
    const value: IGoalsContext = useMemo(
        () => ({
            selectedLifeStage,
            setSelectedLifeStage,
            selectedGoalValues,
            setSelectedGoalValues,
            selectedOption,
            setSelectedOption,
            error,
            setError,
            car,
            setcar,
            handleCarChange,
        }),

        [selectedLifeStage, selectedGoalValues, selectedOption, error, car]
    )

    return (
        <GoalsContext.Provider value={value}>{children}</GoalsContext.Provider>
    )
}
