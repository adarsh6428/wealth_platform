import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { FnaReport } from 'src/modules/fnaV2/components/FnaReportPdf'
import { useFnaReport } from 'src/modules/fnaV2/components/FnaReportPdf/useFnaReport'
import { FnaGoalContext } from './context'
import { useFNA, useGoal } from './hooks'

export const FnaGoalProvider = () => {
    const [isAddRetirementOptionsOpen, setIsAddRetirementOptionsOpen] =
        useState(false)

    const {
        allFna,
        fnaForm,
        postUserFNA,
        clientFnaData,
        getClientFna,
        selectedLifeStage,
    } = useFNA()
    const {
        handleDeleteGoals,
        onGoalsSubmit,
        goalsForm,
        retirementForm,
        skippedGoals,
        clientGoalsData,
        selectedGoals,
        retirementData,
        deleteGoal,
        setRetirementData,
        setSelectedGoals,
        setSkippedGoals,
    } = useGoal()

    const { handleGeneratePDF, isGeneratingPdf, refs } = useFnaReport()

    const value = useMemo(
        () => ({
            selectedLifeStage,
            getClientFna,
            handleDeleteGoals,
            onGoalsSubmit,
            goalsForm,
            deleteGoal,
            setSkippedGoals,
            setSelectedGoals,
            skippedGoals,
            clientGoalsData,
            selectedGoals,
            allFna,
            retirementForm,
            fnaForm,
            isAddRetirementOptionsOpen,
            setIsAddRetirementOptionsOpen,
            postUserFNA,
            clientFnaData,
            setRetirementData,
            retirementData,
            handleGeneratePDF,
            isGeneratingPdf,
        }),
        [
            selectedLifeStage,
            getClientFna,
            handleDeleteGoals,
            onGoalsSubmit,
            goalsForm,
            deleteGoal,
            setSkippedGoals,
            setSelectedGoals,
            skippedGoals,
            clientGoalsData,
            selectedGoals,
            allFna,
            retirementForm,
            fnaForm,
            isAddRetirementOptionsOpen,
            postUserFNA,
            clientFnaData,
            setRetirementData,
            retirementData,
            handleGeneratePDF,
            isGeneratingPdf,
        ]
    )
    return (
        <FnaGoalContext.Provider value={value}>
            <FnaReport refs={refs} isGeneratingPdf={isGeneratingPdf} />
            <Outlet />
        </FnaGoalContext.Provider>
    )
}
