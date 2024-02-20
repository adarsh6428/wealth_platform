import {
    Box,
    CircularProgress,
    CircularProgressProps,
    Typography,
    circularProgressClasses,
    styled,
    useTheme,
} from '@mui/material'
import React from 'react'

interface PerformanceProgressProps extends CircularProgressProps {
    progressValue: number
    maxValue: number
    size?: number
    thickness?: number
}

export const SemiPerformanceProgress: React.FC<PerformanceProgressProps> = (
    props
) => {
    const theme = useTheme()
    const { progressValue, maxValue, size, thickness, ...circularProps } = props

    return (
        <PerformanceProgressStyles>
            <Box position="relative" display="inline-flex">
                <CircularProgress
                    variant="determinate"
                    sx={{
                        color: theme.palette.background.default,
                        [`& .${circularProgressClasses.circle}`]: {
                            strokeLinecap: 'round',
                        },
                    }}
                    size={size || 100}
                    thickness={thickness || 5}
                    {...circularProps}
                    value={50}
                />
                <CircularProgress
                    variant="determinate"
                    value={((progressValue / maxValue) * 100) / 2}
                    sx={{
                        position: 'absolute',
                        left: 0,
                        color:
                            progressValue / maxValue < 0.4
                                ? theme.palette.common.redWarning
                                : theme.palette.common.greenWarm,
                        [`& .${circularProgressClasses.circle}`]: {
                            strokeLinecap: 'round',
                        },
                    }}
                    size={size || 100}
                    thickness={thickness || 5}
                    {...circularProps}
                />
            </Box>
            <Box className="performance-progress-content">
                <Box className="performance-progress-item">
                    <Typography variant="h4">{progressValue}</Typography>
                    <Typography
                        variant="body2"
                        className="performance-progress-text"
                    >
                        sales this month
                    </Typography>
                </Box>
            </Box>
            <Box className="speed">
                <Typography variant="body2" className="speed-1">
                    {0}
                </Typography>
                <Typography variant="body2" className="speed-2">
                    {maxValue / 4}
                </Typography>
                <Typography variant="body2" className="speed-3">
                    {maxValue / 2}
                </Typography>
                <Typography variant="body2" className="speed-4">
                    {maxValue * (3 / 4)}
                </Typography>
                <Typography variant="body2" className="speed-5">
                    {maxValue}
                </Typography>
            </Box>
        </PerformanceProgressStyles>
    )
}

const PerformanceProgressStyles = styled(Box)(({ theme }) => ({
    position: 'relative',
    display: 'inline-flex',
    transform: 'rotate(-90deg)',
    padding: theme.spacing(4),
    '.performance-progress-content': {
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: 'rotate(90deg)',
        transformOrigin: 'bottom',
        height: '50%',
    },
    '.performance-progress-item': {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: theme.spacing(0.5),
        '& .performance-progress-data': {
            marginTop: theme.spacing(8),
            paddingBottom: theme.spacing(1),
        },
        '& .performance-progress-text': {
            lineHeight: '1',
        },
    },
    '.speed': {
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        color: '#FFF',
        fontSize: '11px',
        transform: 'rotate(90deg)',
        '& .speed-1': {
            position: 'absolute',
            left: '8px',
            top: '50%',
            transform: 'translateY(-50%) scale(1)',
        },
        '& .speed-2': {
            position: 'absolute',
            top: '13%',
            left: '10%',
        },
        '& .speed-3': {
            position: 'absolute',
            top: '0',
            left: '50%',
            transform: 'translateX(-50%) scale(1)',
        },
        '& .speed-4': {
            position: 'absolute',
            top: '13%',
            right: '10%',
        },
        '& .speed-5': {
            position: 'absolute',
            right: '0px',
            top: '50%',
            transform: 'translateY(-50%) scale(1)',
        },
    },
}))
