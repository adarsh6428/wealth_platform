import {
    Timeline,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
    TimelineItem,
    TimelineSeparator,
} from '@mui/lab'
import {
    Chip,
    CircularProgress,
    Dialog,
    Typography,
    alpha,
    useTheme,
} from '@mui/material'
import { compareAsc, format, parse, parseISO } from 'date-fns'
import { DarkPaper, Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { Nullable } from 'src/utilities'
import { messageType, useRhythmChart } from '..'

interface IRhythmChartProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const TimeLineContent = ({
    displayText,
    messageType,
}: {
    messageType: Nullable<messageType>
    displayText: string
}) => {
    switch (messageType) {
        case 'BOLDH1': {
            return (
                <Typography
                    textTransform="inherit"
                    fontSize={24}
                    fontWeight="800"
                    lineHeight={1.2}
                    textAlign="left"
                >
                    {displayText}
                </Typography>
            )
        }
        case 'BOLDH3': {
            return (
                <Typography
                    textTransform="inherit"
                    variant="overline"
                    lineHeight={1.2}
                    textAlign="left"
                >
                    {displayText}
                </Typography>
            )
        }
        case 'COLORG': {
            return (
                <Chip
                    sx={{
                        backgroundColor: 'success.light',
                    }}
                    label={
                        <Typography variant="body2">{displayText}</Typography>
                    }
                />
            )
        }
        case 'SUBTEXT': {
            return (
                <Chip
                    sx={{
                        backgroundColor: 'primary.dark',
                    }}
                    label={
                        <Typography variant="body2">{displayText}</Typography>
                    }
                />
            )
        }
        case 'NORMAL': {
            return (
                <Typography
                    textTransform="inherit"
                    variant="body2"
                    lineHeight={1.2}
                    textAlign="left"
                >
                    {displayText}
                </Typography>
            )
        }
        default:
            return null
    }
}
export const RhythmChart = ({ open, setOpen }: IRhythmChartProps) => {
    const onClose = () => setOpen(false)
    const { customerData } = useCustomerContext()
    const theme = useTheme()
    const { timeLineDetails, getRhythmChart } = useRhythmChart({ open })
    const sortedTimeLineData = timeLineDetails?.sort((a, b) => {
        const dateA = parseISO(a.createdon ?? new Date().toISOString())
        const dateB = parseISO(b.createdon ?? new Date().toISOString())

        return compareAsc(dateB, dateA)
    })
    const { isMobile } = useViewPort()
    return (
        <Dialog
            open={open}
            onClose={onClose}
            PaperComponent={DarkPaper}
            PaperProps={{
                DarkPaper,
                sx: {
                    maxHeight: '100%',
                    height: '100%',
                    m: 0,
                },
            }}
            fullWidth
            maxWidth="md"
            fullScreen={isMobile}
        >
            <Header
                options={{
                    text: {
                        title: 'Rhythm Chart',
                        subtitle: customerData?.fullName ?? 'Hi User',
                    },
                    iconAction: {
                        primary: onClose,
                    },
                }}
            />
            {getRhythmChart.isFetching ? (
                <CircularProgress
                    size={35}
                    color="secondary"
                    sx={{ alignSelf: 'center' }}
                />
            ) : (
                <Timeline
                    position="right"
                    sx={{
                        margin: 0,
                    }}
                >
                    {sortedTimeLineData?.map(
                        ({
                            createdon,
                            heading,
                            message,
                            messageType,
                            uniqueID,
                        }) => {
                            if (!createdon) return
                            const isMilestone =
                                messageType === 'COLORG' ||
                                messageType === 'SUBTEXT'

                            let parsedDate

                            if (createdon?.includes('T')) {
                                parsedDate = format(
                                    new Date(createdon),
                                    'dd MMM, yy'
                                )
                            } else {
                                const tempParsed = parse(
                                    createdon,
                                    'dd-MM-yyyy hh:mm a',
                                    new Date()
                                )
                                parsedDate = format(tempParsed, 'dd MMM, yy')
                            }

                            return (
                                <TimelineItem
                                    key={uniqueID + createdon + heading}
                                    sx={{
                                        '::before': {
                                            display: ' none',
                                        },
                                    }}
                                >
                                    <TimelineSeparator
                                        sx={{
                                            p: 0,
                                            pl: isMilestone ? 0.6 : 0,
                                        }}
                                    >
                                        {!isMilestone && (
                                            <TimelineDot color="primary" />
                                        )}
                                        <TimelineConnector />
                                    </TimelineSeparator>
                                    <TimelineContent
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                        }}
                                    >
                                        <TimeLineContent
                                            displayText={message ?? ''}
                                            messageType={messageType}
                                        />
                                        {!isMilestone && (
                                            <Typography
                                                color={alpha(
                                                    theme.palette.common.white,
                                                    0.5
                                                )}
                                                fontSize={11}
                                                variant="body1"
                                            >
                                                {parsedDate}
                                            </Typography>
                                        )}
                                    </TimelineContent>
                                </TimelineItem>
                            )
                        }
                    )}
                </Timeline>
            )}
        </Dialog>
    )
}
