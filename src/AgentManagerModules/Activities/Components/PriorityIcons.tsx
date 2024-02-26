import { PriorityHighOutlined } from '@mui/icons-material'
import { Box, styled } from '@mui/material'

export const PriorityIcons = ({ val }: { val: number }) => {
    const priorityIcons = []
    let priorityClass = ''

    if (val === 1) {
        priorityClass = 'normal-class'
    } else if (val === 2) {
        priorityClass = 'medium-class'
    } else if (val === 3) {
        priorityClass = 'high-class'
    }

    for (let i = 0; i < val; i += 1) {
        priorityIcons.push(<PriorityHighOutlined key={i} />)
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
