import {
    Box,
    CircularProgress,
    CircularProgressProps,
    Typography,
} from '@mui/material'

interface IDoughnutProgressProps
    extends Omit<CircularProgressProps, 'variant'> {
    variant?: 'primary' | 'secondary'
}

export const DoughnutProgress = ({
    variant = 'primary',
    value = 0,
    ...props
}: IDoughnutProgressProps) => {
    const getValue = (value: number) => {
        switch (true) {
            case value > 100:
                return 100
            case value < 1:
                return 0
            default:
                return value
        }
    }
    const friendlyValue = getValue(value)
    const getColor = () => {
        switch (true) {
            case value < 50:
                return 'error.main'
            case value < 75:
                return 'error.dark'
            case value >= 75:
                return 'common.lightGreen'
            default:
                return 'error.main'
        }
    }
    const thickness = variant === 'primary' ? 8 : 4
    const color = getColor()
    return (
        <Box
            sx={{
                position: 'relative',
                height: props.size ?? 68,
            }}
        >
            <CircularProgress
                thickness={thickness}
                sx={{
                    color: 'primary.dark',
                    position: 'absolute',
                }}
                variant="determinate"
                value={100}
                size={68}
                {...props}
            />
            <CircularProgress
                thickness={thickness}
                sx={{
                    color,
                }}
                variant="determinate"
                value={friendlyValue || 100}
                size={68}
                {...props}
            />
            {variant === 'secondary' && (
                <Typography
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                    }}
                    variant="caption"
                >
                    {Math.trunc(friendlyValue)}%
                </Typography>
            )}
        </Box>
    )
}
