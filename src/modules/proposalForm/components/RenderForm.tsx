import NavigateNextIcon from '@mui/icons-material/NavigateNext'
import { Breadcrumbs, Stack, Typography } from '@mui/material'
import { useCallback, useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { useLifeInsuranceQuotationContext } from 'src/providers'
import { useProposalContext } from 'src/providers/proposal'
import { FormCard } from './FormCard'
import { InfoBottomBar } from './InfoBottomBar'
import { RepeaterCard } from './RepeaterCard'

export const RenderForm = () => {
    const {
        isSaveFormLoading,
        activeStepGroup,
        pages,
        groupAndRepeaterByPage,
        fieldsByParentId,
        onPartialSaveForm,
        handleToggleExpand,
        isExpanded,
        setIsExpanded,
        currentStepGroupPagesSorted,
        activeStepIndex,
    } = useProposalContext()
    const { quotationDetails } = useLifeInsuranceQuotationContext()
    const form = useFormContext()

    const currentStepFormFieldsForValidation: string[] = useMemo(() => {
        if (!currentStepGroupPagesSorted?.[activeStepIndex]?.ControlId)
            return []
        const visibleGroups = groupAndRepeaterByPage?.[
            currentStepGroupPagesSorted?.[activeStepIndex]?.ControlId
        ].filter(({ VisibleCondition }) => VisibleCondition)
        const visibleFieldIds = visibleGroups?.flatMap((group) =>
            (fieldsByParentId?.[group?.ControlId] ?? []).map(
                (field) => field?.ControlId ?? ''
            )
        )
        return visibleFieldIds ?? []
    }, [
        activeStepIndex,
        currentStepGroupPagesSorted,
        fieldsByParentId,
        groupAndRepeaterByPage,
    ])

    // *expanding every field that has error at once
    const triggerExpand = useCallback(
        () =>
            currentStepGroupPagesSorted?.forEach((page) =>
                groupAndRepeaterByPage?.[page?.ControlId]?.forEach((group) =>
                    (fieldsByParentId?.[group?.ControlId] ?? [])?.some(
                        (field) => {
                            if (
                                form.formState?.errors?.[field?.ControlId ?? '']
                            ) {
                                setIsExpanded?.((p) => ({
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
            currentStepGroupPagesSorted,
            fieldsByParentId,
            form.formState?.errors,
            groupAndRepeaterByPage,
            setIsExpanded,
        ]
    )

    const handleNext = async () => {
        const isCurrentStepValid = await form?.trigger(
            currentStepFormFieldsForValidation
        )

        if (!isCurrentStepValid) {
            triggerExpand()
            return
        }

        onPartialSaveForm({ activeStepGroup })
    }

    const productName: string =
        JSON.parse(
            quotationDetails?.quotationdetailList?.[0]?.outputstring ?? '[]'
        ).find(({ key }: { key: string }) => key === 'ProductName')?.value ??
        'product Name'

    return (
        <>
            <Stack p={2} flex={1} gap={1}>
                <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />}>
                    {currentStepGroupPagesSorted?.map((page, index) => (
                        <Typography
                            variant="overline"
                            key={page.ControlId}
                            sx={{
                                textTransform: 'none',
                                fontWeight:
                                    activeStepIndex === index
                                        ? 'bold'
                                        : 'normal',
                                textDecoration:
                                    activeStepIndex === index
                                        ? 'underline'
                                        : 'none',
                            }}
                        >
                            {page.Caption}
                        </Typography>
                    ))}
                </Breadcrumbs>
                {currentStepGroupPagesSorted?.map((page, index) => {
                    const title = page.StepGroupName
                    if (activeStepIndex !== index) return null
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
                                        {title}
                                    </Typography>
                                    <Typography
                                        // sx={{
                                        //     display: '-webkit-box',
                                        //     '-webkit-box-orient': 'vertical',
                                        //     '-webkit-line-clamp': '2',
                                        //     overflow: 'hidden',
                                        // }}
                                        variant="caption"
                                    >
                                        {page.MainDescription}
                                    </Typography>
                                </>
                            )}
                            {groupAndRepeaterByPage?.[page.ControlId]?.map(
                                (group) => {
                                    if (group.ControlType === 'Repeater') {
                                        return (
                                            <RepeaterCard
                                                key={group.ControlId}
                                                repeater={group}
                                                isExpanded={
                                                    !!isExpanded?.[
                                                        group.ControlId
                                                    ]
                                                }
                                                onToggleExpand={(toggle) =>
                                                    handleToggleExpand?.(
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
                                                !!isExpanded?.[group.ControlId]
                                            }
                                            onToggleExpand={(
                                                toggle?: boolean
                                            ) =>
                                                handleToggleExpand?.(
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
                subtitle={productName}
                onClick={handleNext}
                loading={isSaveFormLoading}
            />
        </>
    )
}
