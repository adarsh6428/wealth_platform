import {
    ArrowForward,
    HelpOutlineOutlined,
    LocalPhoneOutlined,
    OutlinedFlagRounded,
} from '@mui/icons-material'
import {
    Box,
    Chip,
    CircularProgress,
    Divider,
    Drawer,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { differenceInDays, format } from 'date-fns'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Header } from 'src/components'
import {
    ActivityCommentRoll,
    IDocFormat,
    cardActivityDesText,
    cardActivityTitle,
    handleShowHideContent,
} from 'src/modules/Home'
import { IActivityDetails, Nullable } from 'src/utilities'
import { useActivityDetails } from '../..'
import { Comments } from '../Common/ActivityComment'
import { ClosureReschedulingActivity } from './ClosureReschedulingActivity'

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

export const AgentActivityDetails = ({
    allActivities,
    color,
    priority,
}: ActivityDetailsProps) => {
    const [isAddCommentOpen, setIsAddCommentOpen] = useState<boolean>(false)
    const [
        isDeleteCommentAttachmentActive,
        setIsDeleteCommentAttachmentActive,
    ] = useState<boolean>(false)
    const [isDeleteCommentActive, setIsDeleteCommentActive] =
        useState<boolean>(false)
    const [activeComment, setActiveComment] = useState<string>('')
    const [docs, setDocs] = useState<Nullable<IDocFormat[]>>(null)
    const [isViewDocOpen, setIsViewDocOpen] = useState<boolean>(false)
    const [currentViewDoc, setCurrentViewDoc] = useState({ name: '', file: '' })
    const [isActivityClosure, setIsActivityClosure] = useState<boolean>(false)
    const [isActivityRescheduling, setIsActivityRescheduling] =
        useState<boolean>(false)
    const [isReschedulingRequestOpen, setIsReschedulingRequestOpen] =
        useState<boolean>(false)
    const [isClosureCommentRequestOpen, setIsClosureCommentRequestOpen] =
        useState<boolean>(false)
    const [searchParam, setSearchParam] = useSearchParams()

    const handleClose = () => {
        const params = new URLSearchParams(searchParam)
        params.delete('agent-activity')
        setSearchParam(params)
    }

    const activity = allActivities?.find(
        (item) => item.id === searchParam.get('agent-activity')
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

    const showHideActivityContent = handleShowHideContent(
        activity?.activityName ?? ''
    )

    console.log(activity)

    const {
        customerData,
        getCustomer,
        cardActivitymoreText1,
        activityComments,
        getComments,
        commentText,
        setCommentText,
        postComment,
        handleDocs,
        postActivityComment,
        handleDeleteDoc,
        activityClosureSchedule,
        getClosureScheduleActivity,
        handleRequestforClosureSchedule,
    } = useActivityDetails({
        activity,
        setIsAddCommentOpen,
        docs,
        setDocs,
        activeComment,
        setActiveComment,
        setIsActivityClosure,
        setIsActivityRescheduling,
    })

    return (
        <Drawer
            PaperProps={{
                sx: {
                    width: '100%',
                    maxWidth: '600px',
                    backgroundColor: 'background.default',
                },
            }}
            open={!!searchParam.get('agent-activity')}
            onClose={() => handleClose()}
            anchor="right"
            sx={{
                '& > .MuiBackdrop-root': {
                    background: 'none',
                },
            }}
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
                                    </Stack>
                                </Stack>

                                {showHideActivityContent.activityTitle && (
                                    <Typography variant="h5" fontWeight={700}>
                                        {cardActivityTitle(
                                            activity?.activityName ?? '',
                                            name ?? ''
                                        )}
                                    </Typography>
                                )}

                                {showHideActivityContent.activityDesc && (
                                    <Typography variant="body1" fontSize={14}>
                                        {cardActivityDesText(
                                            activity?.activityName ?? '',
                                            name ?? ''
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
                                                {name}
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

                        {getClosureScheduleActivity.isFetching ? (
                            <ActivityLoader />
                        ) : (
                            activityClosureSchedule.length > 0 && (
                                <ClosureReschedulingActivity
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
                                    handleRequestforClosureSchedule={
                                        handleRequestforClosureSchedule
                                    }
                                    // isActivityClosure={isActivityClosure}
                                    // isActivityRescheduling={
                                    //     isActivityRescheduling
                                    // }
                                />
                            )
                        )}
                    </Stack>
                </Stack>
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
            </ActivityDetaisStyle>
        </Drawer>
    )
}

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
