import {
    Timeline,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
    TimelineItem,
    TimelineSeparator,
} from '@mui/lab'
import { Stack, Typography, alpha, useTheme } from '@mui/material'
import { format } from 'date-fns'
import { Nullable } from 'src/utilities'

export const ActivityTimelineSchedule = ({
    scheduleData,
}: {
    scheduleData: Nullable<string>
}) => {
    const theme = useTheme()
    const data = scheduleData?.split('|')

    let restructuredData: {
        rescheduleTime: string
        activityUpdated: string
        info: string
    }[] = []

    const dataLength = data?.length ?? 0

    for (let i = 0; i < (data?.length ?? 0) / 2; i += 1) {
        const meetingData = {
            rescheduleTime: format(
                new Date(data?.[i * 2].split('Z')[0] ?? ''),
                'dd-MMM-yyyy hh:mm a'
            ), // time for rescheduled activity
            activityUpdated: format(
                new Date(data?.[i * 2 + 1].split('Z')[0] ?? ''),
                'dd-MMM-yyyy'
            ), // when activity was updated by agent
            info:
                dataLength === 2
                    ? 'Original Appointment'
                    : i === 0
                      ? 'Latest Reschedule'
                      : i === Math.floor(dataLength / 2) - 1
                        ? 'Original Appointment'
                        : 'Rescheduled',
        }
        restructuredData = [...(restructuredData ?? []), meetingData]
    }

    return (
        <Timeline
            position="right"
            sx={{
                margin: 0,
            }}
        >
            {restructuredData.map((item, index) => (
                <TimelineItem
                    key={item.activityUpdated}
                    sx={{
                        '::before': {
                            display: ' none',
                        },
                    }}
                >
                    <TimelineSeparator>
                        <TimelineDot
                            sx={{
                                backgroundColor: index === 0 ? 'info.main' : '',
                            }}
                        />
                        {index !== restructuredData.length - 1 ? (
                            <TimelineConnector
                                sx={{
                                    backgroundColor:
                                        index === 0 ? 'info.main' : '',
                                }}
                            />
                        ) : null}
                    </TimelineSeparator>
                    <TimelineContent>
                        <Stack gap={0.5}>
                            <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <Typography
                                    variant="body2"
                                    sx={{ opacity: 0.7 }}
                                >
                                    {item.info}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color={alpha(
                                        theme.palette.common.white,
                                        0.5
                                    )}
                                    sx={{ fontSize: '11px' }}
                                >
                                    {item.activityUpdated}
                                </Typography>
                            </Stack>
                            <Typography
                                variant="body1"
                                fontWeight={index === 0 ? 700 : 400}
                            >
                                {item.rescheduleTime}
                            </Typography>
                        </Stack>
                    </TimelineContent>
                </TimelineItem>
            ))}
        </Timeline>
    )
}
