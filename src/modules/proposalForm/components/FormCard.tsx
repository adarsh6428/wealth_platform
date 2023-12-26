import { ExpandMore } from '@mui/icons-material'
import { Card, Collapse, IconButton, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { useProposalContext } from 'src/providers/proposal'
import { IPForm } from 'src/providers/proposal/types'
import { Repeater } from '.'
import { GenericProposalField } from './GenericProposalField'

interface IFormCardProps {
    group: IPForm
}

export const FormCard = ({ group }: IFormCardProps) => {
    const [isExpanded, setIsExpanded] = useState(false)
    const onCollapse = () => {
        setIsExpanded((p) => !p)
    }
    const { fieldsByParentId: fieldsByGroup } = useProposalContext()
    if (group.ControlType === 'Repeater') console.log({ repeater: group })

    if (!group.VisibleCondition) return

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
                onClick={onCollapse}
                direction="row"
                justifyContent="space-between"
            >
                <Typography my={1} fontSize={18} variant="h6">
                    {group.Caption}
                </Typography>
                <IconButton>
                    <ExpandMore
                        sx={{
                            color: 'info.light',
                            transform: isExpanded ? 'rotateX(180deg)' : '',
                            transition: '0.1s ease',
                        }}
                    />
                </IconButton>
            </Stack>
            <Collapse in={isExpanded}>
                <Stack>
                    <Typography variant="body2">
                        {group.MainDescription}
                    </Typography>
                    {fieldsByGroup?.[group.ControlId]?.map((field) => {
                        if (field.ControlType === 'Repeater') {
                            return <Repeater key={field.ControlId} {...field} />
                        }
                        return (
                            <GenericProposalField
                                key={field.ControlId}
                                {...field}
                            />
                        )
                    })}
                </Stack>
            </Collapse>
        </Card>
    )
}
