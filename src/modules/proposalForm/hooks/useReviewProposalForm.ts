import { useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useProposalContext } from 'src/providers/proposal'
import { IPForm } from 'src/providers/proposal/types'

export const useReviewProposalForm = () => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const {
        activeStep,
        pages,
        groupAndRepeaterByPage,
        fieldsByParentId,
        setActiveStep,
        handleToggleExpand,
        controlsInfoByControlId,
    } = useProposalContext()

    const currentStepGroupPages = useMemo(
        () => pages?.filter(({ StepGroupID }) => StepGroupID === activeStep),
        [pages, activeStep]
    )
    const proposalForm = useFormContext()

    const [expandedControlIds, setExpandedControlIds] = useState<string[]>([])

    const handleAccordionChange = (panel: string) => {
        setExpandedControlIds((prev) => {
            const isExpanded = prev.includes(panel)

            return !isExpanded
                ? [...prev, panel]
                : prev.filter((id) => id !== panel)
        })
    }
    const [tabValue, setTabValue] = useState<number>(0)
    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue)
    }

    const allStepFormFields: string[] = useMemo(
        () =>
            (pages ?? [])
                ?.filter(({ VisibleCondition }) => VisibleCondition)
                ?.flatMap((page) =>
                    (groupAndRepeaterByPage?.[page?.ControlId] ?? [])
                        ?.filter(({ VisibleCondition }) => VisibleCondition)
                        ?.flatMap((group) =>
                            (fieldsByParentId?.[group?.ControlId] ?? [])?.map(
                                (field) => field?.ControlId ?? ''
                            )
                        )
                ),
        [fieldsByParentId, groupAndRepeaterByPage, pages]
    )
    const redirectToGroup = (groupControlId: IPForm['ControlId']) => {
        const group = controlsInfoByControlId?.[groupControlId]
        if (!group) return
        const newParams = new URLSearchParams(searchParams)
        newParams.delete('review')
        navigate({
            search: newParams.toString(),
        })
        setActiveStep(group.StepGroupID)
        handleToggleExpand?.(group.ControlId, true)
    }

    return {
        currentStepGroupPages,
        handleAccordionChange,
        tabValue,
        handleTabChange,
        allStepFormFields,
        expandedControlIds,
        groupAndRepeaterByPage,
        fieldsByParentId,
        proposalForm,
        pages,
        redirectToGroup,
    }
}
