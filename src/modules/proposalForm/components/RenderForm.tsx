import { Stack, Typography } from '@mui/material'
import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { useProposalContext } from 'src/providers/proposal'
import { FormCard } from './FormCard'
import { InfoBottomBar } from './InfoBottomBar'
import { RepeaterCard } from './RepeaterCard'

export const RenderForm = () => {
    const {
        setActiveStep,
        activeStep,
        pages,
        groupAndRepeaterByPage,
        stepGroups,
    } = useProposalContext()

    const currentStepGroupPages = useMemo(
        () => pages?.filter(({ StepGroupID }) => StepGroupID === activeStep),
        [pages, activeStep]
    )
    const form = useFormContext()
    const handleNext = () => {
        form.handleSubmit(
            (data) => console.log({ formSubmitData: data }),
            (err) => console.log({ formSubmitError: err })
        )()
        if (activeStep !== stepGroups?.length) setActiveStep((p) => p + 1)
    }

    console.log({ currentStepGroupPages })

    return (
        <>
            <Stack p={2}>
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
                                        {title}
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
                                        whkwuehuwe{page.MainDescription}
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
                                            />
                                        )
                                    }
                                    return (
                                        <FormCard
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
            />
        </>
    )
}
