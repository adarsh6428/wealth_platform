import { yupResolver } from '@hookform/resolvers/yup'
import { Close, ExpandLess, ExpandMore } from '@mui/icons-material'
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
    Button,
    Card,
    Chip,
    Collapse,
    Dialog,
    Divider,
    IconButton,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { differenceInDays, format } from 'date-fns'
import { SetStateAction, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { DateInput, TextInput } from 'src/components'
import { useAgentManagerStore } from 'src/providers'
import {
    IActivityDetails,
    IMessageLogs,
    Nullable,
    formatDateRelative,
    yup,
} from 'src/utilities'
import { ActivityLoader, useActivityReschedulingClosure } from '../..'

export const ClosureReschedulingActivity = ({
    activity,
}: {
    activity: IActivityDetails
}) => {
    const [isClosureCommentRequestOpen, setIsClosureCommentRequestOpen] =
        useState<boolean>(false)
    const [isReschedulingRequestOpen, setIsReschedulingRequestOpen] =
        useState<boolean>(false)

    const {
        handleRequestforClosureSchedule,
        activityClosureSchedule,
        getClosureScheduleActivity,
    } = useActivityReschedulingClosure({ activity })

    const activityClosureLog =
        activityClosureSchedule?.filter(
            (activity) => activity.stages === 'REQUEST_CLOSED'
        ) ?? []

    const activityPostponementLog =
        activityClosureSchedule?.filter(
            (activity) => activity.stages === 'REQUEST_RESCHEDULE'
        ) ?? []

    if (getClosureScheduleActivity.isLoading) return <ActivityLoader />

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
                        handleRequestforClosureSchedule={
                            handleRequestforClosureSchedule
                        }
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
                        handleRequestforClosureSchedule={
                            handleRequestforClosureSchedule
                        }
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
    handleRequestforClosureSchedule,
}: {
    isOpen: boolean
    handleOpenClose: React.Dispatch<SetStateAction<boolean>>
    messageLogs: IMessageLogs[]
    activity?: Nullable<IActivityDetails>
    handleRequestforClosureSchedule: (payload: {
        remark: string
        stages: string
        date?: string
        status: 'APPROVED' | 'DENY'
    }) => void
}) => {
    type StageType = 'REQUEST_CLOSED' | 'REQUEST_RESCHEDULE'
    const { agentLoggedInData } = useAgentManagerStore()
    const [currentDialogStatus, setCurrentDialogStatus] = useState<
        'APPROVED' | 'DENY'
    >('DENY')
    const [activeDialog, setActiveDialog] =
        useState<StageType>('REQUEST_CLOSED')
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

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
                                    agentLoggedInData?.userid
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
                                    agentLoggedInData?.userid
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
                                messageLogs[0].status && (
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

                            {messageLogs[0].stages === 'REQUEST_RESCHEDULE' && (
                                <Typography
                                    variant="body2"
                                    sx={{ fontWeight: 700 }}
                                >
                                    {`${differenceInDays(new Date(activity?.startDate ?? 0), new Date(messageLogs[0].nextActivityDate ?? 0)) > 0 ? 'Prepone' : 'Postpone'} date:
                                            ${format(new Date(messageLogs[0].nextActivityDate ?? 0), 'dd-MMM-yy')}`}
                                </Typography>
                            )}

                            {messageLogs[0].status === '' && (
                                <Stack flexDirection="row" gap={1}>
                                    <Button
                                        variant="contained"
                                        sx={{
                                            flex: 1,
                                            backgroundColor:
                                                'common.redWarning',
                                            fontSize: '13px',
                                        }}
                                        onClick={() => {
                                            setCurrentDialogStatus('DENY')
                                            setActiveDialog(
                                                messageLogs[0]
                                                    .stages as StageType
                                            )
                                            setIsDialogOpen(true)
                                        }}
                                    >
                                        Deny{' '}
                                        {messageLogs[0].stages ===
                                        'REQUEST_CLOSED'
                                            ? 'Closure'
                                            : 'Rescheduling'}
                                    </Button>
                                    <Button
                                        variant="contained"
                                        sx={{
                                            flex: 1,
                                            backgroundColor: 'common.greenWarm',
                                            fontSize: '13px',
                                        }}
                                        onClick={() => {
                                            setCurrentDialogStatus('APPROVED')
                                            setActiveDialog(
                                                messageLogs[0]
                                                    .stages as StageType
                                            )
                                            setIsDialogOpen(true)
                                        }}
                                    >
                                        Approve{' '}
                                        {messageLogs[0].stages ===
                                        'REQUEST_CLOSED'
                                            ? 'Closure'
                                            : 'Rescheduling'}
                                    </Button>
                                </Stack>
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
                                            agentLoggedInData?.userid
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
                                        message.status !== null && (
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

            <ReschedulingClosureDialog
                currentDialogStatus={currentDialogStatus}
                isDialogOpen={isDialogOpen}
                setIsDialogOpen={setIsDialogOpen}
                activeDialog={activeDialog}
                handleRequestforClosureSchedule={
                    handleRequestforClosureSchedule
                }
            />
        </Card>
    )
}

const ReschedulingClosureDialog = ({
    currentDialogStatus,
    activeDialog,
    isDialogOpen,
    setIsDialogOpen,
    handleRequestforClosureSchedule,
}: {
    currentDialogStatus: 'APPROVED' | 'DENY'
    activeDialog: 'REQUEST_CLOSED' | 'REQUEST_RESCHEDULE'
    isDialogOpen: boolean
    setIsDialogOpen: React.Dispatch<SetStateAction<boolean>>
    handleRequestforClosureSchedule: (payload: {
        remark: string
        stages: string
        date?: string
        status: 'APPROVED' | 'DENY'
    }) => void
}) => {
    const theme = useTheme()

    const form = useForm({
        defaultValues: {
            date: '',
            comment: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                date: yup.string(),
                comment: yup.string().required('Comment is required'),
            })
        ),
    })

    const handleFormSubmit = form.handleSubmit((values) => {
        handleRequestforClosureSchedule({
            date: values.date,
            remark: values.comment,
            stages: activeDialog,
            status: currentDialogStatus,
        })
    })

    return (
        <Dialog
            open={isDialogOpen}
            onClose={() => setIsDialogOpen(false)}
            PaperProps={{
                style: {
                    padding: theme.spacing(3),
                    backgroundColor: 'background.default',
                },
            }}
        >
            <Stack flexDirection="row" justifyContent="space-between" gap={1}>
                <Typography variant="h4">
                    {activeDialog === 'REQUEST_CLOSED'
                        ? 'Closure'
                        : 'Rescheduling'}
                </Typography>
                <IconButton onClick={() => setIsDialogOpen(false)}>
                    <Close />
                </IconButton>
            </Stack>
            <FormProvider {...form}>
                <Stack gap={1}>
                    {activeDialog === 'REQUEST_RESCHEDULE' && (
                        <DateInput
                            name="date"
                            label="Date"
                            placeholder="Enter Date"
                        />
                    )}

                    <TextInput
                        name="comment"
                        label="Comment"
                        placeholder="Enter Comment"
                        // sx={{ width: '100%', maxWidth: '480px' }}
                        sx={{ width: '480px' }}
                        multiline
                        maxRows={4}
                    />
                    <Stack flexDirection="row" justifyContent="flex-end">
                        <Button
                            type="submit"
                            sx={{
                                backgroundColor:
                                    currentDialogStatus === 'APPROVED'
                                        ? 'common.greenWarm'
                                        : 'common.redWarning',
                            }}
                            onClick={handleFormSubmit}
                        >
                            {currentDialogStatus === 'APPROVED'
                                ? `Approve ${activeDialog === 'REQUEST_CLOSED' ? 'Closure' : 'Rescheduling'}`
                                : `Deny ${activeDialog === 'REQUEST_CLOSED' ? 'Closure' : 'Rescheduling'}`}
                        </Button>
                    </Stack>
                </Stack>
            </FormProvider>
        </Dialog>
    )
}
