import { ExpandMore } from '@mui/icons-material'
import { Card, Collapse, IconButton, Stack, Typography } from '@mui/material'
import { IPForm } from 'src/providers/proposal/types'
import { Repeater } from '.'

interface IFormCardProps {
    repeater: IPForm
    isExpanded: boolean
    onToggleExpand?: (toggle?: boolean) => void
}

export const RepeaterCard = ({
    repeater,
    isExpanded,
    onToggleExpand,
}: IFormCardProps) => {
    if (repeater.VisibleCondition === 0) return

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
                onClick={() => onToggleExpand?.()}
                direction="row"
                justifyContent="space-between"
                sx={{ cursor: 'pointer' }}
            >
                <Typography my={1} fontSize={18} variant="h6">
                    {repeater.Caption}
                </Typography>
                {onToggleExpand ? (
                    <IconButton aria-label="expand-icon">
                        <ExpandMore
                            sx={{
                                color: 'info.light',
                                transform: isExpanded ? 'rotateX(180deg)' : '',
                                transition: '0.1s ease',
                            }}
                        />
                    </IconButton>
                ) : null}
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
