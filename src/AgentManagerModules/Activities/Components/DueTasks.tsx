import { Typography, styled } from '@mui/material'

interface IDueTasksProps {
    taskOpen: number
    totalTasks: number
}

export const DueComponent: React.FC<IDueTasksProps> = ({
    taskOpen,
    totalTasks,
}) => {
    let textCol = ''

    if (taskOpen / totalTasks > 0.7) {
        textCol = 'green'
    } else if (taskOpen / totalTasks >= 0.3 && taskOpen / totalTasks <= 0.7) {
        textCol = 'yellow'
    } else if (taskOpen / totalTasks < 0.3) {
        textCol = 'red'
    }

    return (
        <DueActivityStyles
            variant="body1"
            className={textCol}
        >{`${taskOpen} / ${totalTasks}`}</DueActivityStyles>
    )
}

const DueActivityStyles = styled(Typography)(({ theme }) => ({
    '&.green': {
        color: theme.palette.common.lightGreen2,
    },
    '&.yellow': {
        color: theme.palette.error.dark,
    },
    '&.red': {
        color: theme.palette.common.redWarning,
    },
}))
