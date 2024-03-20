import {
    ArrowForward,
    HelpOutlineOutlined,
    LocalPhoneOutlined,
    OutlinedFlagRounded,
} from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Chip,
    CircularProgress,
    Divider,
    Drawer,
    IconButton,
    Stack,
    Switch,
    Typography,
    styled,
} from '@mui/material'
import { differenceInDays, format } from 'date-fns'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'
import { IActivityDetails, Nullable } from 'src/utilities'
import {
    ActivityCommentRoll,
    ActivityRequestClosureDialog,
    ActivityRescheduleDialog,
    ClosureReschedulingComment,
    Comments,
    DeleteCommentAttachmentDialog,
    DeleteCommentDialog,
    IDocFormat,
    RequestCompletionDateChangeDialog,
    TakeActionCard,
    ViewDocBeforeUpload,
    cardActivityDesText,
    cardActivityTitle,
    handleShowHideContent,
    useActivityDetails,
} from '..'

interface ActivityDetailsProps {
    allActivities: Nullable<IActivityDetails[]>
    priority: 'HIGH' | 'MEDIUM' | 'LOW'
    color?: string
}

const ActivityLoader = () => (
    <CircularProgress
        size={40}
        color="secondary"
        sx={{ alignSelf: 'center' }}
    />
)

export const ActivityDetails = ({
    allActivities,
    color,
    priority,
}: ActivityDetailsProps) => {
    const [isAddCommentOpen, setIsAddCommentOpen] = useState(false)
    const [showTakeActionOptions, setShowTakeActionOptions] = useState(false)
    const [searchParam, setSearchParam] = useSearchParams()
    const [docs, setDocs] = useState<Nullable<IDocFormat[]>>(null)
    const [isViewDocOpen, setIsViewDocOpen] = useState<boolean>(false)
    const [currentViewDoc, setCurrentViewDoc] = useState({ name: '', file: '' })
    const [activeComment, setActiveComment] = useState<string>('')
    const [isClosureCommentRequestOpen, setIsClosureCommentRequestOpen] =
        useState<boolean>(false)
    const [isReschedulingRequestOpen, setIsReschedulingRequestOpen] =
        useState<boolean>(false)

    const [isActivityClosure, setIsActivityClosure] = useState<boolean>(false)
    const [isActivityRescheduling, setIsActivityRescheduling] =
        useState<boolean>(false)
    const [isCompletionDateChangeOpen, setIsCompletionDateChangeOpen] =
        useState<boolean>(false)
    const [isDeleteCommentActive, setIsDeleteCommentActive] =
        useState<boolean>(false)
    const [
        isDeleteCommentAttachmentActive,
        setIsDeleteCommentAttachmentActive,
    ] = useState<boolean>(false)

    const handleClose = () => {
        const params = new URLSearchParams(searchParam)
        params.delete('activity')
        setSearchParam(params)
        setIsAddCommentOpen(false)
        setShowTakeActionOptions(false)
        setDocs(null)
        setIsViewDocOpen(false)
        setActiveComment('')
        setIsActivityClosure(false)
        setIsActivityRescheduling(false)
        setIsCompletionDateChangeOpen(false)
        setIsDeleteCommentActive(false)
        setIsDeleteCommentAttachmentActive(false)
    }
    const activity = allActivities?.find(
        (item) => item.id === searchParam.get('activity')
    )

    const {
        updateActivityStatus,
        takeActionMasters,
        customerData,
        getCustomer,
        commentText,
        setCommentText,
        postActivityComment,
        activityComments,
        getComments,
        handleDocs,
        postComment,
        handleDeleteDoc,
        handleStatusChange,
        handleRequestforClosureSchedule,
        handleDeleteCommentAttachment,
        handleDeleteComment,
        getClosureScheduleActivity,
        activityClosureSchedule,
        cardActivitymoreText1,
    } = useActivityDetails({
        activity,
        handleClose,
        setIsAddCommentOpen,
        docs,
        setDocs,
        setIsActivityClosure,
        setIsActivityRescheduling,
        setShowTakeActionOptions,
        setIsCompletionDateChangeOpen,
        activeComment,
        setActiveComment,
    })

    const showHideActivityContent = handleShowHideContent(
        activity?.activityName ?? ''
    )

    const daysRemaining = () => {
        if (activity?.endDate) {
            const days = differenceInDays(
                new Date(activity?.endDate),
                new Date()
            )
            if (days >= 0) {
                return `${days} Days Left`
            }
            return 'Due Date Passed'
        }
        return 'Due Today'
    }
    const name = activity?.taskSubHeading?.slice(
        0,
        activity?.taskSubHeading?.indexOf('|')
    )
    const phoneNumber = activity?.taskDescription?.split('|')[1]

    return (
        <Drawer
            PaperProps={{
                sx: {
                    width: '100%',
                    backgroundColor: 'background.default',
                },
            }}
            open={!!searchParam.get('activity')}
            onClose={() => handleClose()}
            anchor="right"
        >
            <Header
                options={{
                    text: {
                        title: activity?.taskHeading ?? 'Activity Details',
                    },
                    iconAction: {
                        primary: () => handleClose(),
                    },
                    icon: {
                        secondary: <HelpOutlineOutlined />,
                    },
                }}
            />
            <ActivityDetaisStyle>
                <Stack>
                    <Stack p={2} direction="column" gap={2} minHeight="100dvh">
                        {showHideActivityContent.dateFromTo && (
                            <Stack className="card-date-details">
                                <Stack className="flex-vertical">
                                    <Typography variant="h1" fontSize={11}>
                                        {format(
                                            new Date(
                                                activity?.startDate ??
                                                    new Date()
                                            ),
                                            'dd MMM , yyyy'
                                        )}
                                    </Typography>
                                    <ArrowForward fontSize="small" />
                                    <Typography variant="h1" fontSize={11}>
                                        {format(
                                            new Date(
                                                activity?.endDate ?? new Date()
                                            ),
                                            'dd MMM , yyyy'
                                        )}
                                    </Typography>
                                </Stack>
                                <Typography variant="body2" fontSize={11}>
                                    {daysRemaining()}
                                </Typography>
                            </Stack>
                        )}

                        {getCustomer.isFetching ? (
                            <ActivityLoader />
                        ) : (
                            <Stack
                                bgcolor="background.paper"
                                direction="column"
                                gap={2}
                                p={2}
                                borderRadius={4}
                            >
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    gap={1}
                                >
                                    <Chip
                                        label={
                                            <Stack className="flex-vertical">
                                                <OutlinedFlagRounded fontSize="small" />
                                                <Typography
                                                    variant="h6"
                                                    fontSize={11}
                                                >
                                                    {priority}
                                                </Typography>
                                            </Stack>
                                        }
                                        sx={{
                                            borderRadius: 2,
                                            bgcolor: color,
                                        }}
                                    />

                                    <Stack
                                        bgcolor={
                                            activity?.status === 'WIP'
                                                ? 'common.darkGreen'
                                                : 'primary.dark'
                                        }
                                        sx={{
                                            px: 1.5,
                                            borderRadius: 6,
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            gap: 0.5,
                                        }}
                                    >
                                        <Typography variant="body2">
                                            Work In Progress
                                        </Typography>
                                        <Switch
                                            checked={activity?.status === 'WIP'}
                                            sx={{ alignSelf: 'center' }}
                                            onChange={() =>
                                                handleStatusChange()
                                            }
                                        />
                                    </Stack>
                                </Stack>

                                {showHideActivityContent.activityTitle && (
                                    <Typography variant="h5" fontWeight={700}>
                                        {cardActivityTitle(
                                            activity?.activityName ?? '',
                                            activity?.activityName === 'MEETING'
                                                ? activity.taskDescription?.slice(
                                                      0,
                                                      activity?.taskDescription?.indexOf(
                                                          '|'
                                                      )
                                                  )
                                                : name ?? ''
                                        )}
                                    </Typography>
                                )}

                                {showHideActivityContent.activityDesc && (
                                    <Typography variant="body1" fontSize={14}>
                                        {cardActivityDesText(
                                            activity?.activityName ?? '',
                                            activity?.activityName === 'MEETING'
                                                ? activity.taskDescription?.slice(
                                                      0,
                                                      activity?.taskDescription?.indexOf(
                                                          '|'
                                                      )
                                                  )
                                                : name ?? ''
                                        )}
                                    </Typography>
                                )}

                                <Divider />

                                {showHideActivityContent.customerAgentDetail && (
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Stack direction="column" gap={0.5}>
                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    color: 'info.light',
                                                    textDecoration: 'underline',
                                                }}
                                            >
                                                {activity?.activityName ===
                                                'MEETING'
                                                    ? activity.taskDescription?.slice(
                                                          0,
                                                          activity?.taskDescription?.indexOf(
                                                              '|'
                                                          )
                                                      )
                                                    : name}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                fontSize={11}
                                            >
                                                {phoneNumber}
                                            </Typography>
                                        </Stack>
                                        <IconButton
                                            href={`tel:${phoneNumber}`}
                                            sx={{
                                                alignItems: 'center',
                                                backgroundColor:
                                                    'common.themeBgBlue',
                                                width: '45px',
                                                height: '45px',
                                            }}
                                            disableRipple
                                            className="call"
                                        >
                                            <LocalPhoneOutlined />
                                        </IconButton>
                                    </Stack>
                                )}

                                {showHideActivityContent.planProductDetail && (
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                    >
                                        <Stack direction="column" gap={0.5}>
                                            <Typography
                                                variant="h6"
                                                color="info.light"
                                                sx={{
                                                    color: 'info.light',
                                                    textDecoration: 'underline',
                                                }}
                                            >
                                                Plan / Product / Policy
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                fontSize={11}
                                            >
                                                Identification Number (if any)
                                            </Typography>
                                        </Stack>
                                        <IconButton
                                            href={`tel:${phoneNumber}`}
                                            sx={{
                                                alignItems: 'center',
                                                backgroundColor:
                                                    'common.themeBgBlue',
                                                width: '45px',
                                                height: '45px',
                                            }}
                                            disableRipple
                                            className="call"
                                        >
                                            <LocalPhoneOutlined />
                                        </IconButton>
                                    </Stack>
                                )}

                                {showHideActivityContent.moreText1 && (
                                    <Typography variant="body1">
                                        {cardActivitymoreText1(
                                            activity?.activityName ?? ''
                                        )}
                                    </Typography>
                                )}

                                {showHideActivityContent.moreText2 && (
                                    <Typography variant="body1">
                                        More Details 2
                                    </Typography>
                                )}

                                {showHideActivityContent.assignedBy && (
                                    <Typography
                                        variant="h1"
                                        fontSize={11}
                                        color="warning.light"
                                    >
                                        Assigned TO YOU by MANAGER NAME
                                    </Typography>
                                )}
                            </Stack>
                        )}

                        {getClosureScheduleActivity.isFetching ? (
                            <ActivityLoader />
                        ) : (
                            activityClosureSchedule.length > 0 && (
                                <ClosureReschedulingComment
                                    isClosureCommentRequestOpen={
                                        isClosureCommentRequestOpen
                                    }
                                    setIsClosureCommentRequestOpen={
                                        setIsClosureCommentRequestOpen
                                    }
                                    isReschedulingRequestOpen={
                                        isReschedulingRequestOpen
                                    }
                                    setIsReschedulingRequestOpen={
                                        setIsReschedulingRequestOpen
                                    }
                                    activityClosureSchedule={
                                        activityClosureSchedule
                                    }
                                    activity={activity}
                                />
                            )
                        )}

                        {getComments.isFetching ? (
                            <ActivityLoader />
                        ) : (
                            <Comments
                                activityComments={activityComments}
                                setIsAddCommentOpen={setIsAddCommentOpen}
                                setIsDeleteCommentAttachmentActive={
                                    setIsDeleteCommentAttachmentActive
                                }
                                setIsDeleteCommentActive={
                                    setIsDeleteCommentActive
                                }
                                setActiveComment={setActiveComment}
                                setCommentText={setCommentText}
                            />
                        )}

                        <TakeActionCard
                            name={activity?.activityName ?? ''}
                            open={showTakeActionOptions}
                            setOpen={setShowTakeActionOptions}
                            takeActionMasters={takeActionMasters}
                        />
                    </Stack>
                    <ButtonContainer>
                        <LoadingButton
                            loading={updateActivityStatus.isLoading}
                            fullWidth
                            onClick={() => setShowTakeActionOptions(true)}
                            variant="contained"
                        >
                            {`Take Action
                        (${
                            (takeActionMasters[
                                activity?.activityName as keyof typeof takeActionMasters
                            ] &&
                                takeActionMasters[
                                    activity?.activityName as keyof typeof takeActionMasters
                                ].length) ??
                            0
                        })`}
                        </LoadingButton>
                    </ButtonContainer>
                </Stack>
            </ActivityDetaisStyle>
            <ActivityCommentRoll
                isAddCommentOpen={isAddCommentOpen}
                setIsAddCommentOpen={setIsAddCommentOpen}
                postComment={postComment}
                handleDocs={handleDocs}
                postActivityComment={postActivityComment}
                commentText={commentText}
                setCommentText={setCommentText}
                docs={docs}
                setIsViewDocOpen={setIsViewDocOpen}
                setCurrentViewDoc={setCurrentViewDoc}
                handleDeleteDoc={handleDeleteDoc}
            />
            <ViewDocBeforeUpload
                isViewDocOpen={isViewDocOpen}
                setIsViewDocOpen={setIsViewDocOpen}
                currentViewDoc={currentViewDoc}
                handleDeleteDoc={handleDeleteDoc}
            />
            <ActivityRequestClosureDialog
                isActivityClosure={isActivityClosure}
                setIsActivityClosure={setIsActivityClosure}
                activity={activity}
                name={name}
                handleRequestforClosureSchedule={
                    handleRequestforClosureSchedule
                }
            />
            <ActivityRescheduleDialog
                isActivityRescheduling={isActivityRescheduling}
                setIsActivityRescheduling={setIsActivityRescheduling}
                activity={activity}
                name={name}
                handleRequestforClosureSchedule={
                    handleRequestforClosureSchedule
                }
            />
            <RequestCompletionDateChangeDialog
                isCompletionDateChangeOpen={isCompletionDateChangeOpen}
                setIsCompletionDateChangeOpen={setIsCompletionDateChangeOpen}
            />
            <DeleteCommentDialog
                activeComment={activeComment}
                isDeleteCommentActive={isDeleteCommentActive}
                setIsDeleteCommentActive={setIsDeleteCommentActive}
                handleDeleteComment={handleDeleteComment}
            />
            <DeleteCommentAttachmentDialog
                activeComment={activeComment}
                isDeleteCommentAttachmentActive={
                    isDeleteCommentAttachmentActive
                }
                setIsDeleteCommentAttachmentActive={
                    setIsDeleteCommentAttachmentActive
                }
                handleDeleteCommentAttachment={handleDeleteCommentAttachment}
            />
        </Drawer>
    )
}

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
})

const ActivityDetaisStyle = styled(Box)(({ theme }) => ({
    '.card-date-details': {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.palette.common.darkBlue,
        padding: theme.spacing(1.5),
        borderRadius: theme.spacing(6),
    },
    '.flex-vertical': {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing(1),
    },
}))
