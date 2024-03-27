import { Typography, useTheme } from '@mui/material'

interface IDueTasksProps {
    taskOpen: number
    totalTasks: number
}

export const DueComponent: React.FC<IDueTasksProps> = ({
    taskOpen,
    totalTasks,
}) => {
    const theme = useTheme()
    let textCol = ''

    if (taskOpen / totalTasks > 0.7) {
        textCol = theme.palette.common.lightGreen2 ?? ''
    } else if (taskOpen / totalTasks >= 0.3 && taskOpen / totalTasks <= 0.7) {
        textCol = theme.palette.error.dark
    } else if (taskOpen / totalTasks < 0.3) {
        textCol = theme.palette.common.redWarning ?? ''
    }

    return (
        <Typography
            variant="body1"
            sx={{ color: textCol }}
        >{`${taskOpen} / ${totalTasks}`}</Typography>
    )
}
