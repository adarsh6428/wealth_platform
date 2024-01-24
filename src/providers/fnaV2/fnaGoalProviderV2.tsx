import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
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
        ]
    )
    return (
        <FnaGoalContext.Provider value={value}>
            <Outlet />
        </FnaGoalContext.Provider>
    )
}
