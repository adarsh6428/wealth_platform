import { ExpandMore } from '@mui/icons-material'
import { Card, Collapse, IconButton, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { IPForm } from 'src/providers/proposal/types'
import { Repeater } from '.'

interface IFormCardProps {
    repeater: IPForm
}

export const RepeaterCard = ({ repeater }: IFormCardProps) => {
    const [isExpanded, setIsExpanded] = useState(false)
    const onCollapse = () => {
        setIsExpanded((p) => !p)
    }
    if (repeater.ControlType === 'Repeater') console.log({ repeater })

    if (!repeater.VisibleCondition) return

    return (
        <Card
            sx={{
                p: 2,
                pb: 3,
                borderRadius: 4,
            }}
            key={repeater.ControlId}
        >
            <Stack
                onClick={onCollapse}
                direction="row"
                justifyContent="space-between"
            >
                <Typography my={1} fontSize={18} variant="h6">
                    {repeater.Caption}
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
                        {repeater.MainDescription}
                    </Typography>
                    <Repeater {...repeater} />
                </Stack>
            </Collapse>
        </Card>
    )
}
