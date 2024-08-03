import {
    AddCommentOutlined,
    AttachFile,
    Delete,
    DeleteOutlineOutlined,
    MoreVert,
    OpenInFullOutlined,
    SendOutlined,
} from '@mui/icons-material'
import {
    Button,
    Card,
    Chip,
    CircularProgress,
    Divider,
    Drawer,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    TextField,
    Typography,
    styled,
} from '@mui/material'
import { format } from 'date-fns'
import { useState } from 'react'
import { IDocFormat } from 'src/modules/Home'
import { useAgentManagerStore, useGlobalContext } from 'src/providers'
import { IActivityDetails, Nullable } from 'src/utilities'
import { ActivityLoader, useActivityComment } from '../..'

export const Comments = ({ activity }: { activity: IActivityDetails }) => {
    const [isAddCommentOpen, setIsAddCommentOpen] = useState<boolean>(false)
    const [docs, setDocs] = useState<Nullable<IDocFormat[]>>(null)
    const [activeComment, setActiveComment] = useState<string>('')
    const [commentMenuAnchorEl, setCommentMenuAnchorEl] =
        useState<null | HTMLElement>(null)
    const [openMenu, setOpenMenu] = useState<string>('')

    const { loggedInData: agentLoggedInData } = useAgentManagerStore()
    const userId = agentLoggedInData?.userid
    const { openFilePreview } = useGlobalContext()

    const {
        activityComments,
        getComments,
        handleDeleteDoc,
        postComment,
        setCommentText,
        handleDocs,
        postActivityComment,
        commentText,
        AgentData,
        handleDeleteCommentAttachment,
        handleDeleteComment,
    } = useActivityComment({
        activity,
        setIsAddCommentOpen,
        docs,
        setDocs,
        activeComment,
        setActiveComment,
    })

    const handleCommentMenuOpen = (
        event: React.MouseEvent<HTMLButtonElement>,
        menuId: string
    ) => {
        setCommentMenuAnchorEl(event.currentTarget)
        setOpenMenu(menuId)
    }
    const handleCommentMenuClose = () => {
        setCommentMenuAnchorEl(null)
        setOpenMenu('')
        setCommentText('')
        setActiveComment('')
    }

    const dateFormat = (createdOn: string) => {
        if (new Date(createdOn).getDate() === new Date().getDate()) {
            return 'Today'
        }
        if (new Date(createdOn).getDate() === new Date().getDate() - 1) {
            return 'Yesterday'
        }
        return format(new Date(createdOn), 'dd MMM')
    }

    if (getComments.isLoading) return <ActivityLoader />

    return (
        <>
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
                        aria-label="Open Comments"
                    >
                        <AddCommentOutlined />
                    </IconButton>
                </Stack>
                <Stack direction="column" gap={2}>
                    {activityComments &&
                        activityComments
                            ?.sort((a, b) => {
                                const dateA = new Date(
                                    a.updatedon !== ''
                                        ? a.updatedon
                                        : a.createdOn
                                ).getTime()
                                const dateB = new Date(
                                    b.updatedon !== ''
                                        ? b.updatedon
                                        : b.createdOn
                                ).getTime()
                                return dateB - dateA
                            })
                            ?.map((comment) => {
                                const time = format(
                                    new Date(
                                        comment?.updatedon !== ''
                                            ? comment?.updatedon
                                            : comment?.createdOn
                                    ),
                                    'h:mm a'
                                )
                                return (
                                    <Stack
                                        key={`${comment?.createdOn}${comment?.comments}`}
                                        direction="column"
                                        gap={0.5}
                                    >
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                        >
                                            <Typography variant="h6">
                                                {comment?.createdBy === userId
                                                    ? 'You'
                                                    : `${AgentData?.firstName} ${AgentData?.lastName}`}
                                            </Typography>
                                            <Stack
                                                gap={1}
                                                direction="row"
                                                alignItems="center"
                                                justifyContent="space-between"
                                            >
                                                <Typography
                                                    fontSize={11}
                                                    variant="body2"
                                                >
                                                    {dateFormat(
                                                        comment?.updatedon !==
                                                            ''
                                                            ? comment?.updatedon
                                                            : comment?.createdOn
                                                    )}
                                                    {', '}
                                                    {time}
                                                </Typography>
                                                <IconButton
                                                    onClick={(e) =>
                                                        handleCommentMenuOpen(
                                                            e,
                                                            comment?.id
                                                        )
                                                    }
                                                    sx={{ p: 0 }}
                                                    aria-label="Comment Options"
                                                >
                                                    <MoreVert
                                                        sx={{
                                                            color: 'info.light',
                                                        }}
                                                    />
                                                </IconButton>
                                                <Menu
                                                    anchorEl={
                                                        commentMenuAnchorEl
                                                    }
                                                    open={
                                                        openMenu === comment?.id
                                                    }
                                                    onClose={
                                                        handleCommentMenuClose
                                                    }
                                                    id={comment?.id}
                                                >
                                                    <MenuItem
                                                        onClick={() => {
                                                            setActiveComment(
                                                                comment?.id
                                                            )
                                                            setIsAddCommentOpen(
                                                                true
                                                            )
                                                            setCommentText(
                                                                comment?.comments
                                                            )
                                                        }}
                                                    >
                                                        Edit
                                                    </MenuItem>
                                                    <Divider />
                                                    <MenuItem
                                                        onClick={() => {
                                                            handleDeleteComment(
                                                                comment?.id
                                                            )
                                                        }}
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
                                            {comment?.comments}
                                        </Typography>
                                        {comment?.lstdocument?.length ? (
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
                                                {comment?.lstdocument?.map(
                                                    (doc) => (
                                                        <Stack
                                                            key={`${doc?.docfile}${doc?.docname}`}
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
                                                                    openFilePreview(
                                                                        {
                                                                            files: [
                                                                                {
                                                                                    id: 'userDocId',
                                                                                    path: doc?.docfile,
                                                                                },
                                                                            ],
                                                                        }
                                                                    )
                                                                }
                                                                color="info"
                                                                fontSize="small"
                                                            />
                                                            <Typography
                                                                variant="h2"
                                                                fontSize={11}
                                                            >
                                                                {doc?.docname}
                                                            </Typography>
                                                            <DeleteOutlineOutlined
                                                                onClick={() => {
                                                                    handleDeleteCommentAttachment(
                                                                        doc?.id ??
                                                                            ''
                                                                    )
                                                                }}
                                                                color="info"
                                                                fontSize="small"
                                                            />
                                                        </Stack>
                                                    )
                                                )}
                                            </Stack>
                                        ) : null}
                                    </Stack>
                                )
                            })}
                </Stack>
            </Stack>

            <Drawer
                open={isAddCommentOpen}
                onClose={() => setIsAddCommentOpen(false)}
                anchor="bottom"
                sx={{
                    zIndex: '1500',
                    backgroundColor: 'transparent',
                    '.MuiDrawer-paper': {
                        backgroundColor: 'primary.dark',
                    },
                }}
                PaperProps={{
                    style: {
                        borderRadius: '0px',
                        backgroundColor: 'primary.dark',
                    },
                }}
            >
                {postComment.isLoading ? (
                    <CircularProgress
                        size={40}
                        color="secondary"
                        sx={{ alignSelf: 'center' }}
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
                                            accept="image/*,application/pdf"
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
                                        disabled={
                                            commentText.length === 0 ||
                                            commentText.trim() === ''
                                        }
                                    >
                                        <SendOutlined />
                                    </Button>
                                ),
                                sx: {
                                    position: 'sticky',
                                    border: 0,
                                    backgroundColor: 'primary.dark',
                                },
                            }}
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            fullWidth
                            multiline
                            maxRows={4}
                            onKeyDown={(e) => {
                                if (
                                    e.key === 'Enter' &&
                                    commentText?.length > 0 &&
                                    commentText.trim() !== ''
                                ) {
                                    postActivityComment()
                                }
                            }}
                            sx={{
                                '& fieldset': {
                                    border: 0,
                                },
                            }}
                        />
                        {docs && docs.length > 0 ? (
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
                                            backgroundColor:
                                                'background.default',
                                            height: '40px',
                                            borderRadius: 6,
                                            px: 2,
                                        }}
                                        key={doc?.name}
                                        label={doc?.name}
                                        icon={
                                            <OpenInFullOutlined
                                                onClick={() => {
                                                    openFilePreview({
                                                        files: [
                                                            {
                                                                id: doc?.name,
                                                                path: doc?.image,
                                                            },
                                                        ],
                                                    })
                                                }}
                                                sx={{
                                                    color: 'common.redWarning',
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
        </>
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
