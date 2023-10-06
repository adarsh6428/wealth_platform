import { createContext, useContext } from 'react'

export interface IFNADataContext {
    fnaScoreDetail: { fnaId: string; score: number }[]
    fnaScore: number
    fnaCompletionPercentage: number
    fnaIdMap: Record<string, { fnaId: string; score: number }>
    updateScoreForStep: (stepName: string, score: number) => void
}
export const FNAContext = createContext<IFNADataContext>({
    fnaScoreDetail: [],
    fnaScore: 0,
    fnaCompletionPercentage: 0,
    fnaIdMap: {},
    updateScoreForStep: () => {},
})
export const useFNAContext = () => useContext(FNAContext)
