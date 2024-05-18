import { ExpandLess, ExpandMore } from '@mui/icons-material'
import {
    Timeline,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
    TimelineItem,
    TimelineSeparator,
    timelineItemClasses,
} from '@mui/lab'
import {
    Box,
    Card,
    Chip,
    Collapse,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { differenceInDays, format } from 'date-fns'
import { SetStateAction } from 'react'
import { useLoginStore } from 'src/providers'
import {
    IActivityDetails,
    IMessageLogs,
    Nullable,
    formatDateRelative,
} from 'src/utilities'

export const ClosureReschedulingComment = ({
    isClosureCommentRequestOpen,
    setIsClosureCommentRequestOpen,
    isReschedulingRequestOpen,
    setIsReschedulingRequestOpen,
    activityClosureSchedule,
    activity,
}: {
    isClosureCommentRequestOpen: boolean
    setIsClosureCommentRequestOpen: React.Dispatch<SetStateAction<boolean>>
    isReschedulingRequestOpen: boolean
    setIsReschedulingRequestOpen: React.Dispatch<SetStateAction<boolean>>
    activityClosureSchedule: Nullable<IMessageLogs[]>
    activity: IActivityDetails | undefined
}) => {
    const activityClosureLog =
        activityClosureSchedule?.filter(
            (activity) => activity.stages === 'REQUEST_CLOSED'
        ) ?? []

    const activityPostponementLog =
        activityClosureSchedule?.filter(
            (activity) => activity.stages === 'REQUEST_RESCHEDULE'
        ) ?? []

    return (
        <>
            {activityClosureLog.length > 0 && (
                <>
                    <Stack flexDirection="row" gap={0.5}>
                        <Box
                            justifyContent="center"
                            component="img"
                            src="/assets/icons/closure_request.svg"
                        />
                        <Typography variant="h5">Closure Request</Typography>
                    </Stack>
                    <SecondaryComment
                        isOpen={isClosureCommentRequestOpen}
                        handleOpenClose={setIsClosureCommentRequestOpen}
                        messageLogs={activityClosureLog}
                    />
                </>
            )}

            {activityPostponementLog.length > 0 && (
                <>
                    <Stack flexDirection="row" gap={0.5}>
                        <Box
                            justifyContent="center"
                            component="img"
                            src="/assets/icons/closure_request.svg"
                        />
                        <Typography variant="h5">
                            Rescheduling Request
                        </Typography>
                    </Stack>
                    <SecondaryComment
                        isOpen={isReschedulingRequestOpen}
                        handleOpenClose={setIsReschedulingRequestOpen}
                        messageLogs={
                            activityClosureSchedule?.filter(
                                (activity) =>
                                    activity.stages === 'REQUEST_RESCHEDULE'
                            ) ?? []
                        }
                        activity={activity}
                    />
                </>
            )}
        </>
    )
}

const SecondaryComment = ({
    isOpen,
    handleOpenClose,
    messageLogs,
    activity,
}: {
    isOpen: boolean
    handleOpenClose: React.Dispatch<SetStateAction<boolean>>
    messageLogs: IMessageLogs[]
    activity?: IActivityDetails | undefined
}) => {
    const { loggedInData: userLoggedInData } = useLoginStore()
    return (
        <Card>
            <Timeline
                sx={{
                    [`& .${timelineItemClasses.root}:before`]: {
                        flex: 0,
                        p: 0,
                        paddingLeft: 1,
                    },
                }}
            >
                <TimelineItem>
                    <TimelineSeparator>
                        <TimelineDot
                            sx={{
                                backgroundColor:
                                    messageLogs[0].createdBy ===
                                    userLoggedInData?.userid
                                        ? '#0E86A6'
                                        : '',
                                padding: '6px',
                            }}
                        />
                        {messageLogs.length > 1 && (
                            <TimelineConnector
                                sx={{ backgroundColor: 'info.light' }}
                            />
                        )}
                    </TimelineSeparator>
                    <TimelineContent>
                        <Stack gap={1}>
                            <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6">
                                    {messageLogs[0].createdBy ===
                                    userLoggedInData?.userid
                                        ? 'You'
                                        : messageLogs[0].createdBy}
                                </Typography>
                                <Typography variant="body2" fontSize="11px">
                                    {formatDateRelative(
                                        messageLogs[0].createdon
                                    )}
                                </Typography>
                            </Stack>

                            {messageLogs[0].status !== '' &&
                                messageLogs[0].status &&
                                messageLogs[0].status !==
                                    'REQUEST_FOR_APPROVAL' && (
                                    <Box>
                                        <Chip
                                            label={messageLogs[0].status}
                                            sx={{
                                                backgroundColor:
                                                    messageLogs[0].status ===
                                                    'DENIED'
                                                        ? 'common.redWarning'
                                                        : 'success.light',
                                            }}
                                        />
                                    </Box>
                                )}

                            <Typography variant="body2" sx={{ opacity: '0.7' }}>
                                {messageLogs[0].remark}
                            </Typography>

                            {messageLogs[0].stages === 'REQUEST_RESCHEDULE' &&
                                messageLogs[0].createdBy ===
                                    userLoggedInData?.userid && (
                                    <Typography
                                        variant="body2"
                                        sx={{ fontWeight: 700 }}
                                    >
                                        {`${differenceInDays(new Date(activity?.startDate ?? 0), new Date(messageLogs[0].nextActivityDate ?? 0)) > 0 ? 'Prepone' : 'Postpone'} date:
                                            ${format(new Date(messageLogs[0].nextActivityDate ?? 0), 'dd-MMM-yy')}`}
                                    </Typography>
                                )}
                        </Stack>
                    </TimelineContent>
                </TimelineItem>
                <Collapse in={isOpen}>
                    {messageLogs.slice(1).map((message, index) => (
                        <TimelineItem key={message.id}>
                            <TimelineSeparator>
                                <TimelineDot
                                    sx={{
                                        backgroundColor: '#0E86A6',
                                        padding: '6px',
                                    }}
                                />

                                {index !== messageLogs.length - 2 && (
                                    <TimelineConnector
                                        sx={{
                                            backgroundColor: 'info.light',
                                        }}
                                    />
                                )}
                            </TimelineSeparator>
                            <TimelineContent>
                                <Stack gap={1}>
                                    <Stack
                                        flexDirection="row"
                                        alignItems="center"
                                        justifyContent="space-between"
                                    >
                                        <Typography variant="h6">
                                            {message.createdBy ===
                                            userLoggedInData?.userid
                                                ? 'You'
                                                : message.createdBy}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            fontSize="11px"
                                        >
                                            {formatDateRelative(
                                                message.createdon
                                            )}
                                        </Typography>
                                    </Stack>

                                    {message.status !== '' &&
                                        message.status !== null &&
                                        message.status !==
                                            'REQUEST_FOR_APPROVAL' && (
                                            <Box>
                                                <Chip
                                                    label={message.status}
                                                    sx={{
                                                        backgroundColor:
                                                            message.status ===
                                                            'DENIED'
                                                                ? 'common.redWarning'
                                                                : 'success.light',
                                                    }}
                                                />
                                            </Box>
                                        )}

                                    <Typography
                                        variant="body2"
                                        sx={{ opacity: '0.7' }}
                                    >
                                        {message.remark}
                                    </Typography>

                                    {message.stages ===
                                        'REQUEST_RESCHEDULE' && (
                                        <Typography
                                            variant="body2"
                                            sx={{ fontWeight: 700 }}
                                        >
                                            {`${differenceInDays(new Date(activity?.startDate ?? 0), new Date(message.nextActivityDate ?? 0)) > 0 ? 'Prepone' : 'Postpone'} date:
                                                                                        ${format(new Date(message.nextActivityDate ?? 0), 'dd-MMM-yy')}`}
                                        </Typography>
                                    )}
                                </Stack>
                            </TimelineContent>
                        </TimelineItem>
                    ))}
                </Collapse>
            </Timeline>

            {messageLogs.length > 1 && (
                <>
                    <Divider />
                    <Stack alignItems="center">
                        {isOpen ? (
                            <IconButton
                                onClick={() => handleOpenClose((p) => !p)}
                                sx={{ p: 2 }}
                            >
                                <ExpandLess />
                            </IconButton>
                        ) : (
                            <IconButton
                                onClick={() => handleOpenClose((p) => !p)}
                                sx={{ p: 2 }}
                            >
                                <ExpandMore />
                            </IconButton>
                        )}
                    </Stack>
                </>
            )}
        </Card>
    )
}
