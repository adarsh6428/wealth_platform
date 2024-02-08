import {
    AddCommentOutlined,
    ArrowForward,
    AttachFile,
    HelpOutlineOutlined,
    LocalPhoneOutlined,
    OpenInFullOutlined,
    OutlinedFlagRounded,
} from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import {
    Button,
    Card,
    Chip,
    CircularProgress,
    Divider,
    Drawer,
    IconButton,
    Stack,
    TextField,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { differenceInDays, differenceInYears, format } from 'date-fns'
import { Fragment, SetStateAction, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'
import { useGlobalContext, useLoginStore } from 'src/providers'
import {
    IActivityDetails,
    IComments,
    Nullable,
    TakeActionMasters,
    handleLaunchPhone,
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
}: {
    activityComments: Nullable<IComments[]>
    setIsAddCommentOpen: React.Dispatch<SetStateAction<boolean>>
}) => {
    const { openFilePreview } = useGlobalContext()
    const { userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid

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
                                <Typography fontSize={11} variant="body2">
                                    {date()} {time}
                                </Typography>
                            </Stack>
                            <Typography variant="body2">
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
                                        '-ms-overflow-style': 'none',
                                        'scrollbar-width': 'none',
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
                                            <Typography
                                                variant="h2"
                                                fontSize={11}
                                            >
                                                {doc.docname}
                                            </Typography>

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

    const handleClose = () => {
        const params = new URLSearchParams(searchParam)
        params.delete('activity')
        setSearchParam(params)
        setIsAddCommentOpen(false)
        setShowTakeActionOptions(false)
        setDocs(null)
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
    } = useActivityDetails({
        activity,
        handleClose,
        setIsAddCommentOpen,
        docs,
        setDocs,
    })
    const isBirthday = activity?.activityName === 'BIRTHDAY_GREETINGS'

    const daysRemaining = () => {
        if (!isBirthday && activity?.endDate) {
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
                        title: 'Activity Details',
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
                    <Stack direction="row" justifyContent="space-between">
                        <Stack direction="row" alignItems="center">
                            <Typography variant="h1" fontSize={11}>
                                {format(
                                    new Date(activity?.startDate ?? new Date()),
                                    'dd MMM , yyyy'
                                )}
                            </Typography>
                            {activity?.endDate && !isBirthday && (
                                <Stack direction="row" alignItems="center">
                                    <ArrowForward fontSize="small" />
                                    <Typography variant="h1" fontSize={11}>
                                        {format(
                                            new Date(activity.endDate),
                                            'dd MMM , yyyy'
                                        )}
                                    </Typography>
                                </Stack>
                            )}
                        </Stack>
                        <Typography variant="body2" fontSize={11}>
                            {daysRemaining()}
                        </Typography>
                    </Stack>

                    {isBirthday && getCustomer.isFetching ? (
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
                                    label="OPEN"
                                    color="info"
                                    sx={{
                                        fontWeight: 700,
                                        borderRadius: 4,
                                        backgroundColor: 'primary.dark',
                                    }}
                                />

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
                            </Stack>
                            <Typography variant="h5" fontWeight={700}>
                                {activity?.taskHeading}
                            </Typography>
                            {!isBirthday && (
                                <Typography variant="body1" fontSize={11}>
                                    {activity?.taskDescription}
                                </Typography>
                            )}
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                            >
                                <Stack direction="column" gap={0.5}>
                                    <Typography variant="h6">{name}</Typography>
                                    <Typography variant="body2" fontSize={11}>
                                        {phoneNumber}
                                    </Typography>
                                </Stack>

                                <IconButton
                                    onClick={(e) => {
                                        if (!window.flutter_inappwebview) return
                                        e.preventDefault()
                                        if (!phoneNumber) return
                                        handleLaunchPhone(phoneNumber)
                                    }}
                                    href={`tel:${phoneNumber}`}
                                    target="_blank"
                                    sx={{
                                        alignItems: 'center',
                                        backgroundColor: 'common.themeBgBlue',
                                        width: '45px',
                                        height: '45px',
                                    }}
                                    disableRipple
                                    className="call"
                                >
                                    <LocalPhoneOutlined />
                                </IconButton>
                            </Stack>
                            {isBirthday && customerData && (
                                <Typography variant="h6">
                                    Turned{' '}
                                    {differenceInYears(
                                        new Date(),
                                        new Date(customerData?.dob)
                                    )}{' '}
                                    Today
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
                        Take Action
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
                        backgroundColor: 'transparent !important',
                        borderRadius: '0px !important',
                    },
                }}
                PaperProps={{
                    style: {
                        borderRadius: '20px',
                        margin: '16px',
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
                        {docs ? (
                            <Stack
                                bgcolor="transparent"
                                p={1}
                                direction="row"
                                gap={1}
                                overflow="scroll"
                            >
                                {docs?.map((doc) => (
                                    <Chip
                                        color="info"
                                        key={doc.name}
                                        label={doc.name}
                                    />
                                ))}
                            </Stack>
                        ) : null}
                        <TextField
                            placeholder="Enter your comment here"
                            InputProps={{
                                endAdornment: (
                                    <Button
                                        variant="text"
                                        component="label"
                                        color="secondary"
                                    >
                                        {' '}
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
                                sx: {
                                    position: 'sticky',
                                    borderRadius: '20px',
                                },
                            }}
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            fullWidth
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    postActivityComment()
                                }
                            }}
                        />
                    </Card>
                )}
            </Drawer>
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
