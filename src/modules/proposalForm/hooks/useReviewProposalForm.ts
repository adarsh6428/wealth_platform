import { useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { useProposalContext } from 'src/providers/proposal'

export const useReviewProposalForm = () => {
    const { activeStep, pages, groupAndRepeaterByPage, fieldsByParentId } =
        useProposalContext()

    const currentStepGroupPages = useMemo(
        () => pages?.filter(({ StepGroupID }) => StepGroupID === activeStep),
        [pages, activeStep]
    )
    const proposalForm = useFormContext()

    console.log({
        proposalForm,
        activeStep,
        pages,
        groupAndRepeaterByPage,
        fieldsByParentId,
    })
    const [expandedControlIds, setExpandedControlIds] = useState<string[]>([])

    const handleAccordionChange =
        (panel: string) =>
        (event: React.SyntheticEvent, isExpanded: boolean) => {
            setExpandedControlIds(
                isExpanded
                    ? [...expandedControlIds, panel]
                    : expandedControlIds.filter((id) => id !== panel)
            )
        }
    const [tabValue, setTabValue] = useState<number>(0)
    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue)
    }

    const currentStepFormFields: string[] = useMemo(
        () =>
            (currentStepGroupPages ?? [])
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
        [currentStepGroupPages, fieldsByParentId, groupAndRepeaterByPage]
    )

    return {
        currentStepGroupPages,
        handleAccordionChange,
        tabValue,
        handleTabChange,
        currentStepFormFields,
        expandedControlIds,
        groupAndRepeaterByPage,
        fieldsByParentId,
        proposalForm,
    }
}
