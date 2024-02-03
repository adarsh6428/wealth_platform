import { PriorityHighOutlined } from '@mui/icons-material'
import { Box, styled } from '@mui/material'

export const PriorityIcons = ({ val }: { val: string }) => {
    const priorityIcons = []
    let priorityClass = ''

    if (val === 'HIGH') {
        priorityClass = 'normal-class'
        for (let i = 0; i < 3; i += 1) {
            priorityIcons.push(<PriorityHighOutlined key={i} />)
        }
    } else if (val === 'MEDIUM') {
        priorityClass = 'medium-class'
        for (let i = 0; i < 2; i += 1) {
            priorityIcons.push(<PriorityHighOutlined key={i} />)
        }
    } else if (val === 'LOW') {
        priorityClass = 'high-class'
        priorityIcons.push(<PriorityHighOutlined key={0} />)
    }

    return (
        <PriorityIconStyle className={priorityClass}>
            {priorityIcons}
        </PriorityIconStyle>
    )
}

const PriorityIconStyle = styled(Box)(({ theme }) => ({
    svg: {
        marginLeft: '-8px',
    },
    '&.high-class': {
        color: theme.palette.common.redWarning,
    },
    '&.medium-class': {
        color: theme.palette.error.dark,
    },
    '&.normal-class': {
        color: '#0A5F75',
    },
}))
