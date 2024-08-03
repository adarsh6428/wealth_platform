import { ExpandMore } from '@mui/icons-material'
import {
    Box,
    Card,
    Collapse,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useState } from 'react'
import { IPForm } from 'src/providers/proposal/types'

export const AdditionalInformationCards = ({
    pages,
    groupAndRepeaterByPage,
    formattedSectionsInput,
}: {
    pages: IPForm[] | undefined
    groupAndRepeaterByPage: Record<string, IPForm[]> | undefined
    formattedSectionsInput: Record<string, IPForm[]> | undefined
}) => {
    const [isCollapseOpen, setIsCollapseOpen] = useState(0)

    const handleCollapse = (id: number) => {
        if (id === isCollapseOpen) {
            setIsCollapseOpen(0)
        } else {
            setIsCollapseOpen(id)
        }
    }

    const handleYesNoData = (value: string) => {
        let textValue = value
        if (value.toLowerCase() === 'n') {
            textValue = 'No'
        }
        if (value.toLowerCase() === 'y') {
            textValue = 'Yes'
        }
        return textValue
    }

    return (
        <Box>
            {pages?.map((page) => {
                const title = page.StepGroupName
                if (
                    // condition if the page is needed to show & if the sub childs has length > 0
                    page.VisibleCondition === 0 ||
                    groupAndRepeaterByPage?.[page.ControlId].every(
                        (group) =>
                            group.VisibleCondition === 0 ||
                            (formattedSectionsInput?.[group.ControlId]
                                ?.length ?? 0) === 0
                    )
                ) {
                    return null
                }
                return (
                    <Stack gap={2} mb={2} key={page.ControlId}>
                        <Typography mt={1} variant="h4">
                            {title}
                        </Typography>
                        {groupAndRepeaterByPage?.[page.ControlId]?.map(
                            (group) => {
                                if (
                                    group.VisibleCondition === 0 ||
                                    (formattedSectionsInput?.[group.ControlId]
                                        ?.length ?? 0) === 0
                                ) {
                                    return null
                                }

                                return (
                                    <Card
                                        key={group.ControlId}
                                        sx={{ borderRadius: 3, padding: 2 }}
                                    >
                                        <Stack
                                            gap={2}
                                            flexDirection="row"
                                            alignItems="center"
                                            justifyContent="space-between"
                                            onClick={() =>
                                                handleCollapse(group.Id)
                                            }
                                        >
                                            <Typography variant="h5">
                                                {group.Caption}
                                            </Typography>
                                            <IconButton>
                                                <ExpandMore
                                                    sx={{
                                                        transform:
                                                            isCollapseOpen ===
                                                            group.Id
                                                                ? 'rotate(180deg)'
                                                                : '',
                                                        transition: '0.3s',
                                                    }}
                                                />
                                            </IconButton>
                                        </Stack>
                                        <Collapse
                                            in={isCollapseOpen === group.Id}
                                        >
                                            <Stack gap={2} mt={2}>
                                                {formattedSectionsInput?.[
                                                    group.ControlId
                                                ]?.map((field) => (
                                                    <Stack
                                                        key={field.ControlId}
                                                        gap={0.25}
                                                    >
                                                        <Typography
                                                            variant="body1"
                                                            sx={{
                                                                color: '#8c9597',
                                                            }}
                                                        >
                                                            {field.Caption}
                                                        </Typography>
                                                        <Typography
                                                            variant="body1"
                                                            fontWeight={700}
                                                        >
                                                            {handleYesNoData(
                                                                field.DefaultValue ??
                                                                    ''
                                                            )}
                                                        </Typography>
                                                    </Stack>
                                                ))}
                                            </Stack>
                                        </Collapse>
                                    </Card>
                                )
                            }
                        )}
                    </Stack>
                )
            })}
        </Box>
    )
}
