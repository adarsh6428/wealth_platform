import { AxiosResponse } from 'axios'
import { createContext, useContext } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { UseMutationResult, UseQueryResult } from 'react-query'
import { GeneratePDFArgs } from 'src/modules/fnaV2/components/FnaReportPdf/useFnaReport'
import {
    GoalsSchema,
    TGoalSchemaKey,
} from 'src/modules/goalsV2/goals.constants'
import {
    IClientFnaResponse,
    IParsedClientGoals,
    IParsedCustFNAList,
    IPostFna,
    IRetirementData,
    Nullable,
    TFnaFormSchema,
    TRetirementSchema,
} from 'src/utilities'

export interface IFnaGoalContext {
    isAddRetirementOptionsOpen: boolean
    setIsAddRetirementOptionsOpen: React.Dispatch<React.SetStateAction<boolean>>
    postUserFNA?: UseMutationResult<AxiosResponse, unknown, IPostFna>
    clientFnaData: Nullable<IClientFnaResponse>
    retirementForm?: UseFormReturn<TRetirementSchema>
    fnaForm?: UseFormReturn<TFnaFormSchema>
    retirementData: Nullable<IRetirementData>
    setRetirementData: (
        value: React.SetStateAction<Nullable<IRetirementData>>
    ) => void
    allFna?: IParsedCustFNAList
    clientGoalsData: Nullable<IParsedClientGoals>
    skippedGoals: Array<keyof typeof GoalsSchema>
    selectedGoals: Array<keyof typeof GoalsSchema>
    setSelectedGoals: React.Dispatch<
        React.SetStateAction<Array<keyof typeof GoalsSchema>>
    >
    setSkippedGoals: React.Dispatch<
        React.SetStateAction<Array<keyof typeof GoalsSchema>>
    >
    deleteGoal?: UseMutationResult<AxiosResponse, unknown, string, unknown>
    goalsForm?: UseFormReturn
    onGoalsSubmit: (updatedSkippedGoals?: TGoalSchemaKey[]) => void
    handleDeleteGoals: () => Promise<void>
    getClientFna?: UseQueryResult<AxiosResponse>
    selectedLifeStage?: string
    handleGeneratePDF: ({
        download,
        customerShare,
        share,
    }: GeneratePDFArgs) => Promise<void>
    isGeneratingPdf: boolean
    setIsGeneratingPdf: React.Dispatch<React.SetStateAction<boolean>>
    isFNAExpired: boolean
    formattedExpiryDate: string
}
export const FnaGoalContext = createContext<IFnaGoalContext>({
    isAddRetirementOptionsOpen: false,
    setIsAddRetirementOptionsOpen: () => {},
    clientFnaData: null,
    retirementData: null,
    setRetirementData: () => {},
    clientGoalsData: null,
    skippedGoals: [],
    selectedGoals: [],
    setSelectedGoals: () => {},
    setSkippedGoals: () => {},
    onGoalsSubmit: () => {},
    handleDeleteGoals: async () => {},
    handleGeneratePDF: async () => {},
    isGeneratingPdf: false,
    setIsGeneratingPdf: () => {},
    isFNAExpired: false,
    formattedExpiryDate: '',
})

export const useFnaGoalContext = () => useContext(FnaGoalContext)
