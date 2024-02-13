import {
    AddCommentOutlined,
    ArrowForward,
    AttachFile,
    CalendarMonthOutlined,
    Close,
    Delete,
    DeleteOutline,
    DeleteOutlineOutlined,
    HelpOutlineOutlined,
    LocalPhoneOutlined,
    MoreVert,
    OpenInFullOutlined,
    OutlinedFlagRounded,
    SendOutlined,
} from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    Dialog,
    Divider,
    Drawer,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Switch,
    TextField,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { differenceInDays, format } from 'date-fns'
import { Fragment, SetStateAction, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'
import { useGlobalContext, useLoginStore } from 'src/providers'
import {
    IActivityDetails,
    IComments,
    Nullable,
    TakeActionMasters,
} from 'src/utilities'
import { IDocFormat, useActivityDetails } from '..'

interface ActivityDetailsProps {
    allActivities: Nullable<IActivityDetails[]>
    priority: 'HIGH' | 'MEDIUM' | 'LOW'
    color?: string
}

interface TakeActionCardProps {
    open: boolean
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
    name: string
    takeActionMasters: TakeActionMasters
}

const TakeActionCard = ({
    open,
    setOpen,
    name,
    takeActionMasters,
}: TakeActionCardProps) => {
    const theme = useTheme()
    return (
        <Drawer
            open={open}
            onClose={() => setOpen(false)}
            anchor="bottom"
            sx={{
                zIndex: '1500',
            }}
            PaperProps={{
                sx: {
                    borderRadius: 4,
                    m: 2,
                },
            }}
        >
            <Stack
                bgcolor={theme.palette.background.paper}
                textAlign="center"
                gap={2}
                p={2}
                direction="column"
            >
                <Typography variant="h5">Take Action</Typography>
                <Stack direction="column" gap={1}>
                    {takeActionMasters[
                        name as keyof typeof takeActionMasters
                    ]?.map((item, index) => (
                        <Fragment key={item.label}>
                            {index !== 0 && <Divider />}
                            <Button
                                variant="text"
                                onClick={item.action}
                                sx={{
                                    p: 0,
                                    color:
                                        item.label === 'Close Activity'
                                            ? 'error.main'
                                            : 'info.light',
                                }}
                            >
                                {item.label}
                            </Button>
                        </Fragment>
                    ))}
                </Stack>
            </Stack>
        </Drawer>
    )
}

const Comments = ({
    activityComments,
    setIsAddCommentOpen,
    setIsDeleteCommentAttachmentActive,
    setIsDeleteCommentActive,
}: {
    activityComments: Nullable<IComments[]>
    setIsAddCommentOpen: React.Dispatch<SetStateAction<boolean>>
    setIsDeleteCommentAttachmentActive: React.Dispatch<SetStateAction<boolean>>
    setIsDeleteCommentActive: React.Dispatch<SetStateAction<boolean>>
}) => {
    const theme = useTheme()
    const { openFilePreview } = useGlobalContext()
    const { userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid
    const [commentMenuAnchorEl, setCommentMenuAnchorEl] =
        useState<null | HTMLElement>(null)
    const open = Boolean(commentMenuAnchorEl)
    const handleCommentMenuOpen = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {
        setCommentMenuAnchorEl(event.currentTarget)
    }
    const handleCommentMenuClose = () => {
        setCommentMenuAnchorEl(null)
    }

    return (
        <Stack direction="column" gap={2}>
            <Stack direction="row" justifyContent="space-between">
                <Typography variant="h6">
                    {' '}
                    {activityComments?.length
                        ? `${activityComments.length} Comments`
                        : 'No Comments yet'}
                </Typography>
                <IconButton
                    sx={{ alignItems: 'center', p: 0 }}
                    onClick={() => setIsAddCommentOpen(true)}
                >
                    <AddCommentOutlined />
                </IconButton>
            </Stack>
            <Stack direction="column" gap={2}>
                {activityComments?.map((comment) => {
                    const time = format(new Date(comment.createdOn), 'h:mm a')
                    const date = () => {
                        if (
                            new Date(comment.createdOn).getDate() ===
                            new Date().getDate()
                        ) {
                            return 'Today'
                        }
                        if (
                            new Date(comment.createdOn).getDate() ===
                            new Date().getDate() - 1
                        ) {
                            return 'Yesterday'
                        }
                        return format(new Date(comment.createdOn), 'dd MMM')
                    }

                    return (
                        <Stack
                            key={comment.createdOn + comment.comments}
                            direction="column"
                            gap={0.5}
                        >
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Typography variant="h6">
                                    {comment.createdBy === userId
                                        ? 'You'
                                        : comment.createdBy}
                                </Typography>
                                <Stack
                                    gap={1}
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                >
                                    <Typography fontSize={11} variant="body2">
                                        {date()} {time}
                                    </Typography>
                                    <IconButton
                                        onClick={handleCommentMenuOpen}
                                        sx={{ p: 0 }}
                                    >
                                        <MoreVert
                                            sx={{
                                                color: theme.palette.info.light,
                                            }}
                                        />
                                    </IconButton>
                                    <Menu
                                        anchorEl={commentMenuAnchorEl}
                                        open={open}
                                        onClose={handleCommentMenuClose}
                                        MenuListProps={{
                                            'aria-labelledby': 'basic-button',
                                        }}
                                    >
                                        <MenuItem
                                            onClick={handleCommentMenuClose}
                                        >
                                            Edit
                                        </MenuItem>
                                        <Divider />
                                        <MenuItem
                                            onClick={() =>
                                                setIsDeleteCommentActive(true)
                                            }
                                        >
                                            Delete
                                        </MenuItem>
                                    </Menu>
                                </Stack>
                            </Stack>
                            <Typography
                                variant="body2"
                                sx={{ wordWrap: 'break-word' }}
                            >
                                {comment.comments}
                            </Typography>
                            {comment.lstdocument?.length ? (
                                <Stack
                                    direction="row"
                                    gap={1}
                                    overflow="scroll"
                                    sx={{
                                        '::-webkit-scrollbar': {
                                            display: 'none',
                                        },
                                        'msOverflow-style': 'none',
                                        scrollbarWidth: 'none',
                                    }}
                                >
                                    {comment.lstdocument.map((doc) => (
                                        <Stack
                                            key={doc.docfile + doc.docname}
                                            direction="row"
                                            gap={1}
                                            bgcolor="primary.dark"
                                            borderRadius={5}
                                            px={2}
                                            py={1}
                                            alignItems="center"
                                            flexWrap="nowrap"
                                            whiteSpace="nowrap"
                                        >
                                            <OpenInFullOutlined
                                                onClick={() =>
                                                    openFilePreview({
                                                        files: [
                                                            {
                                                                id: 'userDocId',
                                                                path: doc.docfile,
                                                            },
                                                        ],
                                                    })
                                                }
                                                color="info"
                                                fontSize="small"
                                            />
                                            <Typography
                                                variant="h2"
                                                fontSize={11}
                                            >
                                                {doc.docname}
                                            </Typography>
                                            <DeleteOutlineOutlined
                                                onClick={() =>
                                                    setIsDeleteCommentAttachmentActive(
                                                        true
                                                    )
                                                }
                                                color="info"
                                                fontSize="small"
                                            />
                                        </Stack>
                                    ))}
                                </Stack>
                            ) : null}
                        </Stack>
                    )
                })}
            </Stack>
        </Stack>
    )
}

const ViewDocBeforeUpload = ({
    isViewDocOpen,
    setIsViewDocOpen,
    currentViewDoc,
    handleDeleteDoc,
}: {
    isViewDocOpen: boolean
    setIsViewDocOpen: React.Dispatch<SetStateAction<boolean>>
    currentViewDoc: { name: string; file: string }
    handleDeleteDoc: (docName: string) => void
}) => {
    const theme = useTheme()
    return (
        <DrawerOptionsStyle
            open={isViewDocOpen}
            onClose={() => setIsViewDocOpen(false)}
            anchor="right"
            PaperProps={{
                style: {
                    width: '100%',
                    padding: '12px',
                    backgroundColor: `${theme.palette.primary.dark} !important`,
                },
            }}
        >
            <Stack className="content-between">
                <Typography variant="h6" className="showDocTitle">
                    {currentViewDoc.name}
                </Typography>
                <Stack flexDirection="row">
                    <IconButton
                        sx={{ color: theme.palette.common.redWarning }}
                        onClick={() => {
                            setIsViewDocOpen(false)
                            handleDeleteDoc(currentViewDoc.name)
                        }}
                    >
                        <Delete />
                    </IconButton>
                    <IconButton
                        sx={{ color: theme.palette.info.light }}
                        onClick={() => setIsViewDocOpen(false)}
                    >
                        <Close />
                    </IconButton>
                </Stack>
            </Stack>

            <Stack className="dialog-img-center">
                <Box
                    component="img"
                    src={currentViewDoc.file}
                    maxWidth="360px"
                />
            </Stack>
        </DrawerOptionsStyle>
    )
}

const ActivityRequestClosureDialog = ({
    isActivityClosure,
    setIsActivityClosure,
    activity,
    name,
    handleRequestforClosure,
}: {
    isActivityClosure: boolean
    setIsActivityClosure: React.Dispatch<SetStateAction<boolean>>
    activity?: Nullable<IActivityDetails>
    name?: Nullable<string>
    handleRequestforClosure: (str: string) => void
}) => {
    const theme = useTheme()
    const [reasonClosure, setReasonClosure] = useState<string>('')
    return (
        <DialogActivityOptionsStyle
            open={isActivityClosure}
            onClose={() => setIsActivityClosure(!isActivityClosure)}
            fullWidth
            PaperProps={{
                style: {
                    padding: '30px 15px',
                },
            }}
        >
            <Stack className="main-container">
                <Stack className="align-center">
                    <IconButton className="main-dialog-icon" disableRipple>
                        <Close />
                    </IconButton>
                    <Typography variant="h1" className="dialog-title">
                        Activity Closure
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        {`${activity?.taskHeading} - ${name}`}
                    </Typography>
                </Stack>
                <Box>
                    <Typography variant="h6" className="text-req">
                        Reason For Closure
                    </Typography>
                    <TextField
                        placeholder="Enter Reason For Closure"
                        fullWidth
                        multiline
                        value={reasonClosure}
                        onChange={(e) => setReasonClosure(e.target.value)}
                        rows={4}
                        InputProps={{
                            sx: {
                                position: 'sticky',
                                border: 0,
                                background: `${theme.palette.background.default} !important`,
                            },
                        }}
                    />
                </Box>

                <Box>
                    <Button
                        fullWidth
                        variant="contained"
                        onClick={() => {
                            handleRequestforClosure(reasonClosure)
                        }}
                    >
                        Request Closure
                    </Button>
                    <Button
                        onClick={() => setIsActivityClosure(!isActivityClosure)}
                        fullWidth
                        variant="text"
                        sx={{ mt: 2 }}
                    >
                        Cancel
                    </Button>
                </Box>
            </Stack>
        </DialogActivityOptionsStyle>
    )
}

const ActivityPostponementDialog = ({
    isActivityPostponement,
    setIsActivityPostponement,
    activity,
    name,
    handleRequestforPostponement,
}: {
    isActivityPostponement: boolean
    setIsActivityPostponement: React.Dispatch<SetStateAction<boolean>>
    activity?: Nullable<IActivityDetails>
    name?: Nullable<string>
    handleRequestforPostponement: (reqPayload: {
        comment: string
        date: string
    }) => void
}) => {
    const theme = useTheme()
    const [comment, setComment] = useState<string>('')
    const [date, setDate] = useState<string>('')
    return (
        <DialogActivityOptionsStyle
            open={isActivityPostponement}
            onClose={() => setIsActivityPostponement(!isActivityPostponement)}
            fullWidth
            PaperProps={{
                style: {
                    padding: '30px 15px',
                },
            }}
        >
            <Stack className="main-container">
                <Stack className="align-center">
                    <IconButton className="main-dialog-icon">
                        <CalendarMonthOutlined />
                    </IconButton>
                    <Typography variant="h1" className="dialog-title">
                        Activity Postponement
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        {`${activity?.taskHeading} - ${name}`}
                    </Typography>
                </Stack>
                <Box>
                    <Typography variant="h6" className="text-req">
                        Suggested Date of Closure
                    </Typography>
                    <TextField
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        placeholder="Select Date"
                        fullWidth
                    />
                    <Typography variant="h6" className="text-req">
                        Reason For Postponement
                    </Typography>
                    <TextField
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Enter Reason For Postponement"
                        fullWidth
                        multiline
                        rows={4}
                        InputProps={{
                            sx: {
                                position: 'sticky',
                                border: 0,
                                background: `${theme.palette.background.default} !important`,
                            },
                        }}
                    />
                </Box>

                <Box>
                    <Button
                        fullWidth
                        variant="contained"
                        onClick={() => {
                            handleRequestforPostponement({
                                comment,
                                date,
                            })
                        }}
                    >
                        REQUEST POSTPONEMENT
                    </Button>
                    <Button
                        onClick={() =>
                            setIsActivityPostponement(!isActivityPostponement)
                        }
                        fullWidth
                        variant="text"
                        sx={{ mt: 2 }}
                    >
                        Cancel
                    </Button>
                </Box>
            </Stack>
        </DialogActivityOptionsStyle>
    )
}

const RequestCompletionDateChangeDialog = ({
    isCompletionDateChangeOpen,
    setIsCompletionDateChangeOpen,
}: {
    isCompletionDateChangeOpen: boolean
    setIsCompletionDateChangeOpen: React.Dispatch<SetStateAction<boolean>>
}) => {
    const theme = useTheme()
    return (
        <DialogActivityOptionsStyle
            open={isCompletionDateChangeOpen}
            onClose={() =>
                setIsCompletionDateChangeOpen(!isCompletionDateChangeOpen)
            }
            fullWidth
            PaperProps={{
                style: {
                    padding: '30px 15px',
                },
            }}
        >
            <Stack className="main-container">
                <Stack className="align-center">
                    <IconButton className="main-dialog-icon">
                        <CalendarMonthOutlined />
                    </IconButton>
                    <Typography variant="h1" className="dialog-title">
                        Request Completion Date Change
                    </Typography>
                </Stack>
                <Box>
                    <Typography variant="h6" className="text-req">
                        New Completion Date
                    </Typography>
                    <TextField placeholder="Select Date" fullWidth />
                    <Typography
                        variant="h6"
                        className="text-req"
                        sx={{ mt: 1 }}
                    >
                        Comments(if any)
                    </Typography>
                    <TextField
                        placeholder="Enter Comments"
                        fullWidth
                        multiline
                        rows={4}
                        InputProps={{
                            sx: {
                                position: 'sticky',
                                border: 0,
                                background: `${theme.palette.background.default} !important`,
                            },
                        }}
                    />
                </Box>

                <Box>
                    <Button fullWidth variant="contained">
                        REQUEST Date Change
                    </Button>
                    <Button
                        onClick={() =>
                            setIsCompletionDateChangeOpen(
                                !isCompletionDateChangeOpen
                            )
                        }
                        fullWidth
                        variant="text"
                        sx={{ mt: 2 }}
                    >
                        Cancel
                    </Button>
                </Box>
            </Stack>
        </DialogActivityOptionsStyle>
    )
}

const DeleteCommentDialog = ({
    isDeleteCommentActive,
    setIsDeleteCommentActive,
}: {
    isDeleteCommentActive: boolean
    setIsDeleteCommentActive: React.Dispatch<SetStateAction<boolean>>
}) => (
    <DialogActivityOptionsStyle
        open={isDeleteCommentActive}
        onClose={() => setIsDeleteCommentActive(!isDeleteCommentActive)}
        fullWidth
        PaperProps={{
            style: {
                padding: '30px 15px',
            },
        }}
    >
        <Stack className="main-container">
            <Stack className="align-center">
                <IconButton className="main-dialog-icon delete-icon">
                    <DeleteOutline />
                </IconButton>
                <Typography
                    variant="h1"
                    className="dialog-title"
                    sx={{ textAlign: 'center' }}
                >
                    Are you sure you want to delete this comment?
                </Typography>
            </Stack>

            <Box>
                <Button fullWidth variant="contained">
                    Delete Comment
                </Button>
                <Button
                    onClick={() =>
                        setIsDeleteCommentActive(!isDeleteCommentActive)
                    }
                    fullWidth
                    variant="text"
                    sx={{ mt: 2 }}
                >
                    Cancel
                </Button>
            </Box>
        </Stack>
    </DialogActivityOptionsStyle>
)

const DeleteCommentAttachmentDialog = ({
    isDeleteCommentAttachmentActive,
    setIsDeleteCommentAttachmentActive,
}: {
    isDeleteCommentAttachmentActive: boolean
    setIsDeleteCommentAttachmentActive: React.Dispatch<SetStateAction<boolean>>
}) => (
    <DialogActivityOptionsStyle
        open={isDeleteCommentAttachmentActive}
        onClose={() =>
            setIsDeleteCommentAttachmentActive(!isDeleteCommentAttachmentActive)
        }
        fullWidth
        PaperProps={{
            style: {
                padding: '30px 15px',
            },
        }}
    >
        <Stack className="main-container">
            <Stack className="align-center">
                <IconButton className="main-dialog-icon delete-icon">
                    <DeleteOutline />
                </IconButton>
                <Typography
                    variant="h1"
                    className="dialog-title"
                    sx={{ textAlign: 'center' }}
                >
                    Are you sure you want to delete this attachment?
                </Typography>
            </Stack>

            <Box>
                <Button fullWidth variant="contained">
                    Delete Comment
                </Button>
                <Button
                    onClick={() =>
                        setIsDeleteCommentAttachmentActive(
                            !isDeleteCommentAttachmentActive
                        )
                    }
                    fullWidth
                    variant="text"
                    sx={{ mt: 2 }}
                >
                    Cancel
                </Button>
            </Box>
        </Stack>
    </DialogActivityOptionsStyle>
)

export const ActivityDetails = ({
    allActivities,
    color,
    priority,
}: ActivityDetailsProps) => {
    const [isAddCommentOpen, setIsAddCommentOpen] = useState(false)
    const [showTakeActionOptions, setShowTakeActionOptions] = useState(false)
    const theme = useTheme()
    const [searchParam, setSearchParam] = useSearchParams()
    const [docs, setDocs] = useState<Nullable<IDocFormat[]>>(null)
    const [isViewDocOpen, setIsViewDocOpen] = useState<boolean>(false)
    const [currentViewDoc, setCurrentViewDoc] = useState({ name: '', file: '' })
    const [isActivityClosure, setIsActivityClosure] = useState<boolean>(false)
    const [isActivityPostponement, setIsActivityPostponement] =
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
        setIsActivityClosure(false)
        setIsActivityPostponement(false)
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
        handleShowHideContent,
        handleDeleteDoc,
        cardActivityTitle,
        cardActivityDesText,
        handleStatusChange,
    } = useActivityDetails({
        activity,
        handleClose,
        setIsAddCommentOpen,
        docs,
        setDocs,
        setIsActivityClosure,
        setIsActivityPostponement,
        setShowTakeActionOptions,
        setIsCompletionDateChangeOpen,
    })

    const handleRequestforClosure = (comment: string) => {
        updateActivityStatus.mutate(
            {
                review: comment,
                status: 'REQUEST_CLOSED',
            },
            {
                onSuccess: () => {
                    handleClose()
                },
            }
        )
    }

    const handleRequestforPostponement = (commentPayload: {
        comment: string
        date: string
    }) => {
        updateActivityStatus.mutate(
            {
                review: commentPayload.comment,
                date: commentPayload.date,
                status: 'POSTPONEMENT',
            },
            {
                onSuccess: () => {
                    handleClose()
                },
            }
        )
    }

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
    const phoneNumber = activity?.id?.slice(
        Number(activity?.id?.indexOf('_')) + 1,
        activity?.id?.length
    )

    return (
        <Drawer
            PaperProps={{
                sx: {
                    width: '100%',
                    backgroundColor: theme.palette.background.default,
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
            <Stack>
                <Stack p={2} direction="column" gap={2} minHeight="100dvh">
                    {showHideActivityContent.dateFromTo && (
                        <Stack
                            className="card-date-details"
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{
                                background: theme.palette.common.darkBlue,
                                p: 1.5,
                                borderRadius: 6,
                            }}
                        >
                            <Stack direction="row" alignItems="center" gap={1}>
                                <Typography variant="h1" fontSize={11}>
                                    {format(
                                        new Date(
                                            activity?.startDate ?? new Date()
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
                        <CircularProgress
                            size={40}
                            color="secondary"
                            sx={{ alignSelf: 'center' }}
                        />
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
                            >
                                <Chip
                                    label={
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            gap={0.5}
                                        >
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
                                            ? '#185A27'
                                            : 'primary.dark'
                                    }
                                    sx={{
                                        px: 2,
                                        borderRadius: 6,
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        gap: 1,
                                    }}
                                >
                                    <Typography variant="body2">
                                        Work In Progress
                                    </Typography>
                                    <Switch
                                        checked={activity?.status === 'WIP'}
                                        sx={{ p: 1 }}
                                        onChange={() => handleStatusChange()}
                                    />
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
                                                color: theme.palette.info.light,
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
                                            sx={{
                                                color: theme.palette.info.light,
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
                                    More Details 1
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
                        <CircularProgress
                            size={40}
                            sx={{ alignSelf: 'center' }}
                            color="secondary"
                        />
                    ) : (
                        <Comments
                            activityComments={activityComments}
                            setIsAddCommentOpen={setIsAddCommentOpen}
                            setIsDeleteCommentAttachmentActive={
                                setIsDeleteCommentAttachmentActive
                            }
                            setIsDeleteCommentActive={setIsDeleteCommentActive}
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

            <Drawer
                open={isAddCommentOpen}
                onClose={() => setIsAddCommentOpen(false)}
                anchor="bottom"
                sx={{
                    zIndex: '1500',
                    backgroundColor: 'transparent !important',
                    '.MuiDrawer-paper': {
                        backgroundColor: `${theme.palette.primary.dark} !important`,
                    },
                }}
                PaperProps={{
                    style: {
                        borderRadius: '0px !important',
                        backgroundColor: `${theme.palette.primary.dark} !important`,
                    },
                }}
            >
                {postComment.isLoading ? (
                    <CircularProgress
                        size={30}
                        color="secondary"
                        sx={{ alignSelf: 'center', m: 2 }}
                    />
                ) : (
                    <Card sx={{ backgroundColor: 'transparent' }}>
                        <TextField
                            placeholder="Enter your comment here"
                            InputProps={{
                                startAdornment: (
                                    <Button
                                        variant="text"
                                        component="label"
                                        color="secondary"
                                        sx={{ minWidth: 'auto' }}
                                    >
                                        <AttachFile />
                                        <VisuallyHiddenInput
                                            type="file"
                                            id="file"
                                            multiple
                                            onChange={(e) => {
                                                handleDocs({
                                                    imgList:
                                                        e.target.files ??
                                                        ({} as FileList),
                                                })
                                            }}
                                        />
                                    </Button>
                                ),
                                endAdornment: (
                                    <Button
                                        variant="text"
                                        component="label"
                                        color="secondary"
                                        sx={{ minWidth: 'auto' }}
                                        onClick={() => postActivityComment()}
                                    >
                                        <SendOutlined />
                                    </Button>
                                ),
                                sx: {
                                    position: 'sticky',
                                    border: 0,
                                    background: `${theme.palette.primary.dark} !important`,
                                },
                            }}
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            fullWidth
                            multiline
                            maxRows={4}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    postActivityComment()
                                }
                            }}
                            sx={{
                                '& fieldset': {
                                    border: 0,
                                },
                            }}
                        />
                        {docs ? (
                            <Stack
                                bgcolor="transparent"
                                px={2}
                                py={1.5}
                                direction="row"
                                gap={1}
                                flexWrap="wrap"
                            >
                                {docs?.map((doc) => (
                                    <Chip
                                        sx={{
                                            background:
                                                theme.palette.background
                                                    .default,
                                            height: '40px',
                                            borderRadius: 6,
                                            px: 2,
                                        }}
                                        key={doc.name}
                                        label={doc.name}
                                        icon={
                                            <OpenInFullOutlined
                                                onClick={() => {
                                                    setIsViewDocOpen(true)
                                                    setCurrentViewDoc({
                                                        name: doc.name,
                                                        file: doc.image,
                                                    })
                                                }}
                                                sx={{
                                                    color: theme.palette.common
                                                        .redWarning,
                                                }}
                                            />
                                        }
                                        deleteIcon={<Delete />}
                                        onDelete={() =>
                                            handleDeleteDoc(doc.name)
                                        }
                                    />
                                ))}
                            </Stack>
                        ) : null}
                    </Card>
                )}
            </Drawer>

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
                handleRequestforClosure={handleRequestforClosure}
            />

            <ActivityPostponementDialog
                isActivityPostponement={isActivityPostponement}
                setIsActivityPostponement={setIsActivityPostponement}
                activity={activity}
                name={name}
                handleRequestforPostponement={handleRequestforPostponement}
            />

            <RequestCompletionDateChangeDialog
                isCompletionDateChangeOpen={isCompletionDateChangeOpen}
                setIsCompletionDateChangeOpen={setIsCompletionDateChangeOpen}
            />

            <DeleteCommentDialog
                isDeleteCommentActive={isDeleteCommentActive}
                setIsDeleteCommentActive={setIsDeleteCommentActive}
            />

            <DeleteCommentAttachmentDialog
                isDeleteCommentAttachmentActive={
                    isDeleteCommentAttachmentActive
                }
                setIsDeleteCommentAttachmentActive={
                    setIsDeleteCommentAttachmentActive
                }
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

const DrawerOptionsStyle = styled(Drawer)(() => ({
    zIndex: `1550 !important`,
    '.content-between': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    '.showDocTitle': {
        maxWidth: '250px',
        textOverflow: 'ellipsis',
        overflow: 'hidden',
    },
    '.dialog-img-center': {
        alignItems: 'center',
        marginTop: 3,
    },
}))

const DialogActivityOptionsStyle = styled(Dialog)(({ theme }) => ({
    '.main-container': {
        gap: theme.spacing(4),
    },
    '.align-center': {
        alignItems: 'center',
    },
    '.main-dialog-icon': {
        width: '64px',
        height: '64px',
        background: theme.palette.primary.dark,
        '&.delete-icon': {
            background: '#6A2320',
        },
    },
    '.dialog-title': {
        fontSize: '20px',
        marginTop: theme.spacing(3),
    },
    '.text-req': {
        fontSize: '14px',
        marginBottom: theme.spacing(0.5),
    },
}))
