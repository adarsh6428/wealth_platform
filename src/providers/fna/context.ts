import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseQueryResult } from 'react-query'

export interface IFNADataContext {
    fnaScoreDetail: {
        fnaId: string
        score: number
        input: string
        output: string
    }[]
    fnaScore: number
    fnaCompletionPercentage: number
    fnaIdMap: Record<string, { fnaId: string; score: number }>
    updateScoreForStep: (stepName: string, score: number) => void
    getClientFna: UseQueryResult<AxiosResponse>
}
export const FNAContext = createContext<IFNADataContext>({
    fnaScoreDetail: [],
    fnaScore: 0,
    fnaCompletionPercentage: 0,
    fnaIdMap: {},
    updateScoreForStep: () => {},
    getClientFna: {} as UseQueryResult<AxiosResponse>,
})
export const useFNAContext = () => useContext(FNAContext)
