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
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { DateInput, TextInput } from 'src/components'
import { useAgentManagerStore } from 'src/providers'
import {
    IActivityDetails,
    IReschedulingClosureDialog,
    ISecondaryComment,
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
        AgentData,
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
                            alt="Closure Request"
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
                        AgentData={AgentData}
                    />
                </>
            )}

            {activityPostponementLog.length > 0 && (
                <>
                    <Stack flexDirection="row" gap={0.5}>
                        <Box
                            justifyContent="center"
                            component="img"
                            alt="Rescheduling Request"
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
                        AgentData={AgentData}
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
    AgentData,
}: ISecondaryComment) => {
    type StageType = 'REQUEST_CLOSED' | 'REQUEST_RESCHEDULE'
    const { loggedInData: agentLoggedInData } = useAgentManagerStore()
    const [currentDialogStatus, setCurrentDialogStatus] = useState<
        'APPROVED' | 'DENIED'
    >('DENIED')
    const [activeDialog, setActiveDialog] =
        useState<StageType>('REQUEST_CLOSED')
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false)

    const userId = agentLoggedInData?.userid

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
                                    messageLogs[0].createdby === userId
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
                                    {messageLogs[0].createdby === userId
                                        ? 'You'
                                        : `${AgentData?.firstName} ${AgentData?.lastName}`}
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
                                messageLogs[0].createdby !== userId && (
                                    <Typography
                                        variant="body2"
                                        sx={{ fontWeight: 700 }}
                                    >
                                        {`${differenceInDays(new Date(activity?.startDate ?? 0), new Date(messageLogs[0].nextActivityDate ?? 0)) > 0 ? 'Prepone' : 'Postpone'} date:
                                            ${format(new Date(messageLogs[0].nextActivityDate ?? 0), 'dd-MMM-yy')}`}
                                    </Typography>
                                )}

                            {messageLogs[0].status ===
                                'REQUEST_FOR_APPROVAL' && (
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
                                            setCurrentDialogStatus('DENIED')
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
                                            {message.createdby === userId
                                                ? 'You'
                                                : `${AgentData?.firstName} ${AgentData?.lastName}`}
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

                                    {message.stages === 'REQUEST_RESCHEDULE' &&
                                        message.createdby !== userId && (
                                            <Typography
                                                variant="body2"
                                                sx={{ fontWeight: 700 }}
                                            >
                                                {`${differenceInDays(new Date(activity?.startDate ?? 0), new Date(message.nextActivityDate ?? 0)) > 0 ? 'Prepone' : 'Postpone'} date:
                                                                                        ${format(new Date(message.nextActivityDate ?? 0), 'dd-MMM-yy')}`}
                                            </Typography>
                                        )}

                                    {message.status ===
                                        'REQUEST_FOR_APPROVAL' && (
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
                                                    setCurrentDialogStatus(
                                                        'DENIED'
                                                    )
                                                    setActiveDialog(
                                                        message.stages as StageType
                                                    )
                                                    setIsDialogOpen(true)
                                                }}
                                            >
                                                Deny{' '}
                                                {message.stages ===
                                                'REQUEST_CLOSED'
                                                    ? 'Closure'
                                                    : 'Rescheduling'}
                                            </Button>
                                            <Button
                                                variant="contained"
                                                sx={{
                                                    flex: 1,
                                                    backgroundColor:
                                                        'common.greenWarm',
                                                    fontSize: '13px',
                                                }}
                                                onClick={() => {
                                                    setCurrentDialogStatus(
                                                        'APPROVED'
                                                    )
                                                    setActiveDialog(
                                                        message.stages as StageType
                                                    )
                                                    setIsDialogOpen(true)
                                                }}
                                            >
                                                Approve{' '}
                                                {message.stages ===
                                                'REQUEST_CLOSED'
                                                    ? 'Closure'
                                                    : 'Rescheduling'}
                                            </Button>
                                        </Stack>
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
                                aria-label="Expand Less"
                            >
                                <ExpandLess />
                            </IconButton>
                        ) : (
                            <IconButton
                                onClick={() => handleOpenClose((p) => !p)}
                                sx={{ p: 2 }}
                                aria-label="Expand More"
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
}: IReschedulingClosureDialog) => {
    const theme = useTheme()

    const form = useForm({
        defaultValues: {
            date: null,
            comment: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                date: yup.string().nullable(),
                comment: yup.string().required('Comment is required'),
            })
        ),
    })

    const handleFormSubmit = form.handleSubmit((values) => {
        handleRequestforClosureSchedule({
            date: values.date ? values.date : null,
            remark: values.comment,
            stages: currentDialogStatus === 'DENIED' ? 'OPEN' : activeDialog,
            status: currentDialogStatus,
        })
        setIsDialogOpen(false)
        form.reset()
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
