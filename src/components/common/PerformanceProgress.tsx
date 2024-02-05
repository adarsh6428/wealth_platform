import {
    Box,
    CircularProgress,
    CircularProgressProps,
    Stack,
    Typography,
    circularProgressClasses,
    styled,
    useTheme,
} from '@mui/material'

interface PerformanceProgressProps extends CircularProgressProps {
    progressValue: number
    maxValue: number
    showMaxValue?: boolean
    size?: number
    thickness?: number
    isBlock?: boolean
    showPercentage?: boolean
    hideContent?: boolean
    background?: string
    valueInCompletePercent?: boolean
    colors?: [string, string, string]
}

export const PerformanceProgress: React.FC<PerformanceProgressProps> = (
    props
) => {
    const theme = useTheme()
    const {
        progressValue,
        maxValue,
        showMaxValue,
        size,
        thickness,
        isBlock,
        showPercentage,
        hideContent,
        background,
        valueInCompletePercent,
        colors = [],
        ...circularProps
    } = props

    const displayValue = valueInCompletePercent
        ? maxValue !== 0
            ? Math.round((progressValue / maxValue) * 100)
            : 0
        : progressValue

    return (
        <PerformanceProgressStyles>
            <CircularProgress
                variant="determinate"
                sx={{
                    color: background || theme.palette.background.default,
                    [`& .${circularProgressClasses.circle}`]: {
                        strokeLinecap: isBlock ? '' : 'round',
                    },
                }}
                size={size || 100}
                thickness={thickness || 5}
                {...circularProps}
                value={100}
            />
            <CircularProgress
                variant="determinate"
                value={displayValue}
                sx={{
                    color:
                        progressValue / maxValue < 0.4
                            ? colors[0] ?? theme.palette.common.redWarning
                            : progressValue / maxValue >= 0.4 &&
                                progressValue / maxValue <= 0.6
                              ? colors[1] ?? theme.palette.common.greenWarm
                              : colors[2] ?? theme.palette.common.greenWarm,
                    animationDuration: '550ms',
                    position: 'absolute',
                    left: 0,
                    [`& .${circularProgressClasses.circle}`]: {
                        strokeLinecap: isBlock ? '' : 'round',
                    },
                }}
                size={size || 100}
                thickness={thickness || 5}
                {...circularProps}
            />
            {!hideContent && (
                <Box className="performance-progress-content">
                    <Stack className="performance-progress-item">
                        <Typography
                            variant="h6"
                            className="performance-progress-data"
                        >
                            {displayValue}
                            {showPercentage && '%'}
                        </Typography>
                        {showMaxValue && (
                            <Typography
                                variant="body2"
                                className="performance-progress-text"
                            >
                                / {valueInCompletePercent ? '100' : maxValue}
                            </Typography>
                        )}
                    </Stack>
                </Box>
            )}
        </PerformanceProgressStyles>
    )
}

const PerformanceProgressStyles = styled(Box)(({ theme }) => ({
    position: 'relative',
    display: 'inline-flex',
    '.performance-progress-content': {
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    '.performance-progress-item': {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: theme.spacing(0.5),
        '& .performance-progress-data': {
            fontSize: '15px',
            lineHeight: '1',
        },
        '& .performance-progress-text': {
            lineHeight: '1',
            fontSize: '12px',
        },
    },
}))
