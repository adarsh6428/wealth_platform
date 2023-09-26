import { createContext, useContext } from 'react'

export interface IGoalsContext {}
export const GoalsContext = createContext<IGoalsContext>({})
export const useGoalsContext = () => useContext(GoalsContext)
