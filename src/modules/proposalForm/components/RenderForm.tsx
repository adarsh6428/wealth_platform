import { ExpandMore } from '@mui/icons-material'
import { Card, Collapse, IconButton, Stack, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { useProposalContext } from 'src/providers/proposal'
import { GenericProposalFields } from './GenericProposalField'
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

    const contentToDisplay = useMemo(
        () => pages?.filter(({ StepGroupID }) => StepGroupID === activeStep),
        [pages, activeStep]
    )
    const [isExpanded, setIsExpanded] = useState<Record<string, boolean>>({})

    const handleNext = () => {
        setActiveStep((p) => (p !== stepGroups?.length ? p + 1 : p))
    }

    return (
        <>
            <Stack p={2}>
                {contentToDisplay?.map((page) => {
                    const title = page.StepGroupName
                    return (
                        <Stack gap={2} key={page.ControlId}>
                            <Typography my={1} fontSize={18} variant="h6">
                                {title}
                            </Typography>
                            <Typography
                                sx={{
                                    display: '-webkit-box',
                                    '-webkit-box-orient': 'vertical',
                                    '-webkit-line-clamp': '2',
                                    overflow: 'hidden',
                                }}
                                variant="body2"
                            >
                                {page.MainDescription}
                            </Typography>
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
                                            <IconButton
                                                onClick={() =>
                                                    setIsExpanded((p) => ({
                                                        ...p,
                                                        [group.ControlId]:
                                                            !p[group.ControlId],
                                                    }))
                                                }
                                            >
                                                <ExpandMore
                                                // sx={{
                                                //     transform: isExpanded[
                                                //         group.ControlId
                                                //     ]
                                                //         ? 'rotateX(180deg)'
                                                //         : '',
                                                //     transition: '0.5s ease',
                                                // }}
                                                />
                                            </IconButton>
                                        </Stack>
                                        <Collapse
                                            in={!isExpanded[group.ControlId]}
                                        >
                                            <Stack>
                                                <Typography variant="body2">
                                                    {group.MainDescription}
                                                </Typography>
                                                {fieldsByGroup?.[
                                                    group.ControlId
                                                ]?.map((field) => (
                                                    <GenericProposalFields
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
