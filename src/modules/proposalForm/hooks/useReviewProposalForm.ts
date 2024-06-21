import { useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useProposalContext } from 'src/providers/proposal'
import { IPForm } from 'src/providers/proposal/types'

export const useReviewProposalForm = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const navigate = useNavigate()
    const location = useLocation()
    const {
        pages,
        groupAndRepeaterByPage,
        fieldsByParentId,
        setActiveStepGroup,
        handleToggleExpand,
        controlsInfoByControlId,
        currentStepGroupPagesSorted,
        setActiveStepIndex,
    } = useProposalContext()

    const proposalForm = useFormContext()

    const [expandedControlIds, setExpandedControlIds] = useState<string[]>([])

    const handleRedirectTOUploadDocuments = () => {
        const path = location.pathname.split('/')
        path.push('upload-documents')
        const np = new URLSearchParams(searchParams)
        np.delete('review')
        path.push(`?${np.toString()}`)

        navigate(path.join('/'))
    }

    const handleAccordionChange = (panel: string) => {
        setExpandedControlIds((prev) => {
            const isExpanded = prev.includes(panel)

            return !isExpanded
                ? [...prev, panel]
                : prev.filter((id) => id !== panel)
        })
    }
    const currentTab = Number(searchParams.get('tab'))
    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        const np = new URLSearchParams(searchParams)
        if (np.get('tab') === newValue.toString()) return
        np.set('tab', newValue.toString())
        setSearchParams(np)
    }

    const pagesGroupedByStepId = useMemo(
        () =>
            pages?.reduce(
                (acc, page) => {
                    if (!page.Caption) return acc
                    return {
                        ...acc,
                        [page.Caption]: [...(acc[page.Caption] ?? []), page],
                    }
                },
                {} as Record<string, IPForm[]>
            ),
        [pages]
    )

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
        if (!group) {
            console.error('Group not found', groupControlId)
            return
        }

        const stepIndex = Math.max(
            currentStepGroupPagesSorted?.findIndex(
                (page) => page.StepID === group.StepID
            ),
            0
        )
        console.info(
            'Redirecting to group for edit',
            group.StepGroupID,
            stepIndex
        )

        setActiveStepGroup(group.StepGroupID)
        setActiveStepIndex(stepIndex)
        handleToggleExpand?.(group.ControlId, true)
        const newParams = new URLSearchParams(searchParams)
        newParams.delete('review')
        navigate({
            search: newParams.toString(),
        })
    }

    return {
        currentStepGroupPagesSorted,
        handleAccordionChange,
        currentTab,
        handleTabChange,
        allStepFormFields,
        expandedControlIds,
        groupAndRepeaterByPage,
        fieldsByParentId,
        proposalForm,
        pagesGroupedByStepId,
        redirectToGroup,
        handleRedirectTOUploadDocuments,
    }
}
