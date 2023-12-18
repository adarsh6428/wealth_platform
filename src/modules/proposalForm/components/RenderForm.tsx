import { ExpandMore } from '@mui/icons-material'
import { Card, Collapse, IconButton, Stack, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { useProposalContext } from 'src/providers/proposal'
import { GenericProposalField } from './GenericProposalField'
import { InfoBottomBar } from './InfoBottomBar'

export const RenderForm = () => {
    const {
        setActiveStep,
        activeStep,
        pages,
        groupsByPage,
        fieldsByGroup,
        stepGroups,
    } = useProposalContext()

    const currentStepGroupPages = useMemo(
        () => pages?.filter(({ StepGroupID }) => StepGroupID === activeStep),
        [pages, activeStep]
    )
    const [isExpanded, setIsExpanded] = useState<Record<string, boolean>>({})

    const handleNext = () => {
        if (activeStep !== stepGroups?.length) setActiveStep((p) => p + 1)
    }

    const onCollapse = (id: string) => {
        setIsExpanded((p) => ({
            ...p,
            [id]: !p[id],
        }))
    }

    console.log({ currentStepGroupPages })

    return (
        <>
            <Stack p={2}>
                {currentStepGroupPages?.map((page, index) => {
                    const title = page.StepGroupName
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
                                        {page.MainDescription}
                                    </Typography>
                                </>
                            )}
                            {groupsByPage?.[page.ControlId]?.map((group) => {
                                const groupTitle = group.Caption
                                return (
                                    <Card
                                        sx={{
                                            p: 2,
                                            pb: 3,
                                            borderRadius: 4,
                                        }}
                                        key={group.ControlId}
                                    >
                                        <Stack
                                            onClick={() =>
                                                onCollapse(group.ControlId)
                                            }
                                            direction="row"
                                            justifyContent="space-between"
                                        >
                                            <Typography
                                                my={1}
                                                fontSize={18}
                                                variant="h6"
                                            >
                                                {groupTitle}
                                            </Typography>
                                            <IconButton>
                                                <ExpandMore
                                                    sx={{
                                                        color: 'info.light',
                                                        transform: isExpanded[
                                                            group.ControlId
                                                        ]
                                                            ? 'rotateX(180deg)'
                                                            : '',
                                                        transition: '0.1s ease',
                                                    }}
                                                />
                                            </IconButton>
                                        </Stack>
                                        <Collapse
                                            in={isExpanded[group.ControlId]}
                                        >
                                            <Stack>
                                                <Typography variant="body2">
                                                    {group.MainDescription}
                                                </Typography>
                                                {fieldsByGroup?.[
                                                    group.ControlId
                                                ]?.map((field) => (
                                                    <GenericProposalField
                                                        key={field.ControlId}
                                                        {...field}
                                                    />
                                                ))}
                                            </Stack>
                                        </Collapse>
                                    </Card>
                                )
                            })}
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
