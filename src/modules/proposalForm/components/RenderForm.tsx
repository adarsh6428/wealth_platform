import { Stack, Typography } from '@mui/material'
import { useCallback, useMemo, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { useProposalContext } from 'src/providers/proposal'
import { FormCard } from './FormCard'
import { InfoBottomBar } from './InfoBottomBar'
import { RepeaterCard } from './RepeaterCard'

export const RenderForm = () => {
    const {
        isSaveFormLoading,
        activeStep,
        pages,
        groupAndRepeaterByPage,
        fieldsByParentId,
        onPartialSaveForm,
    } = useProposalContext()

    const [isExpanded, setIsExpanded] = useState<Record<string, boolean>>({})
    const currentStepGroupPages = useMemo(
        () => pages?.filter(({ StepGroupID }) => StepGroupID === activeStep),
        [pages, activeStep]
    )
    const form = useFormContext()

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

    // *expanding every field that has error at once
    const triggerExpand = useCallback(
        () =>
            currentStepGroupPages?.forEach((page) =>
                groupAndRepeaterByPage?.[page?.ControlId]?.forEach((group) =>
                    (fieldsByParentId?.[group?.ControlId] ?? [])?.some(
                        (field) => {
                            if (
                                form.formState?.errors?.[field?.ControlId ?? '']
                            ) {
                                setIsExpanded((p) => ({
                                    ...p,
                                    [group?.ControlId ?? '']: true,
                                }))
                                return true
                            }
                            return false
                        }
                    )
                )
            ),
        [
            currentStepGroupPages,
            fieldsByParentId,
            form.formState?.errors,
            groupAndRepeaterByPage,
        ]
    )

    const handleNext = async () => {
        const isCurrentStepValid = await form?.trigger(currentStepFormFields)
        // form.handleSubmit(
        //     (data) => console.log({ formSubmitData: data }),
        //     (err) => console.log({ formSubmitError: err })
        // )()
        if (!isCurrentStepValid) {
            triggerExpand()
            return
        }

        onPartialSaveForm({ activeStep })
    }

    const handleToggleExpand = (controlId: string, toggle?: boolean) => {
        setIsExpanded((p) => ({ ...p, [controlId]: toggle ?? !p[controlId] }))
    }
    // console.log('currentStepGroupPages', currentStepGroupPages)
    return (
        <>
            <Stack p={2} flex={1}>
                {currentStepGroupPages?.map((page, index) => {
                    const title = page.StepGroupName
                    if (page.VisibleCondition === 0) return null
                    return (
                        <Stack gap={2} mb={2} key={page.ControlId}>
                            {index === 0 && (
                                <>
                                    <Typography
                                        mt={1}
                                        fontSize={18}
                                        variant="h6"
                                    >
                                        {`${title} +  (${page.ControlId})`}
                                    </Typography>
                                    <Typography
                                        sx={{
                                            display: '-webkit-box',
                                            '-webkit-box-orient': 'vertical',
                                            '-webkit-line-clamp': '2',
                                            overflow: 'hidden',
                                        }}
                                        variant="caption"
                                    >
                                        {page.MainDescription}
                                    </Typography>
                                </>
                            )}
                            {groupAndRepeaterByPage?.[page.ControlId]?.map(
                                (group) => {
                                    // console.log(
                                    //     'groupAndRepeaterByPage',
                                    //     groupAndRepeaterByPage?.[page.ControlId]
                                    // )
                                    if (group.ControlType === 'Repeater') {
                                        return (
                                            <RepeaterCard
                                                key={group.ControlId}
                                                repeater={group}
                                                isExpanded={
                                                    isExpanded[group.ControlId]
                                                }
                                                onToggleExpand={(toggle) =>
                                                    handleToggleExpand(
                                                        group.ControlId,
                                                        toggle
                                                    )
                                                }
                                            />
                                        )
                                    }
                                    return (
                                        <FormCard
                                            isExpanded={
                                                isExpanded[group.ControlId]
                                            }
                                            onToggleExpand={(
                                                toggle?: boolean
                                            ) =>
                                                handleToggleExpand(
                                                    group.ControlId,
                                                    toggle
                                                )
                                            }
                                            key={group.ControlId}
                                            group={group}
                                        />
                                    )
                                }
                            )}
                        </Stack>
                    )
                })}
            </Stack>
            <InfoBottomBar
                title="Plan Summary"
                subtitle="Protect Super Life"
                onClick={handleNext}
                loading={isSaveFormLoading}
            />
        </>
    )
}
