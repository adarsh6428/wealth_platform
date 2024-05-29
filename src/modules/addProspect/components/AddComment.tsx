import {
    AddCommentOutlined,
    DeleteOutlineOutlined,
    MoreVert,
    OpenInFullOutlined,
} from '@mui/icons-material'
import {
    Divider,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Typography,
} from '@mui/material'
import { format } from 'date-fns'
import {
    DeleteCommentAttachmentDialog,
    DeleteCommentDialog,
    ViewDocBeforeUpload,
} from 'src/modules/Home'
import { useGlobalContext, useLoginStore } from 'src/providers'
import { useCommentProspect } from '..'
import { CommentDrawer } from './CommentDrawer'

export const ProspectComments = () => {
    const { openFilePreview } = useGlobalContext()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid
    const handleCommentMenuOpen = (
        event: React.MouseEvent<HTMLButtonElement>,
        menuId: string
    ) => {
        setCommentMenuAnchorEl(event.currentTarget)
        setOpenMenu(menuId)
    }
    const handleCommentMenuClose = () => {
        setActiveComment('')
        setCommentMenuAnchorEl(null)
        setOpenMenu('')
        setCommentText('')
    }

    const {
        prospectComments,
        setIsAddCommentOpen,
        setIsDeleteCommentAttachmentActive,
        isDeleteCommentAttachmentActive,
        setIsDeleteCommentActive,
        isDeleteCommentActive,
        setActiveComment,
        activeComment,
        setCommentText,
        commentMenuAnchorEl,
        setCommentMenuAnchorEl,
        openMenu,
        setOpenMenu,
        currentViewDoc,
        handleDeleteDoc,
        isViewDocOpen,
        setIsViewDocOpen,
        handleDeleteCommentAttachment,
        handleDeleteComment,
        postComment,
        isAddCommentOpen,
        handleDocs,
        postProspectComment,
        commentText,
        docs,
        setCurrentViewDoc,
    } = useCommentProspect()

    const dateFormat = (createdOn: string) => {
        if (new Date(createdOn).getDate() === new Date().getDate()) {
            return 'Today'
        }
        if (new Date(createdOn).getDate() === new Date().getDate() - 1) {
            return 'Yesterday'
        }
        return format(new Date(createdOn), 'dd MMM')
    }

    return (
        <>
            <Stack direction="column" gap={2}>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h6">
                        {prospectComments?.length
                            ? `${prospectComments.length} Comments`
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
                    {prospectComments
                        ?.sort((a, b) => {
                            const dateA = new Date(
                                a.updatedon !== '' ? a.updatedon : a.createdOn
                            ).getTime()
                            const dateB = new Date(
                                b.updatedon !== '' ? b.updatedon : b.createdOn
                            ).getTime()
                            return dateB - dateA
                        })
                        .map((comment) => {
                            const time = format(
                                new Date(
                                    comment.updatedon !== ''
                                        ? comment.updatedon
                                        : comment.createdOn
                                ),
                                'h:mm a'
                            )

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
                                            <Typography
                                                fontSize={11}
                                                variant="body2"
                                            >
                                                {dateFormat(
                                                    comment.updatedon !== ''
                                                        ? comment.updatedon
                                                        : comment.createdOn
                                                )}
                                                {', '}
                                                {time}
                                            </Typography>
                                            <IconButton
                                                onClick={(e) =>
                                                    handleCommentMenuOpen(
                                                        e,
                                                        comment.id
                                                    )
                                                }
                                                sx={{ p: 0 }}
                                            >
                                                <MoreVert
                                                    sx={{ color: 'info.light' }}
                                                />
                                            </IconButton>
                                            <Menu
                                                anchorEl={commentMenuAnchorEl}
                                                open={openMenu === comment.id}
                                                onClose={handleCommentMenuClose}
                                                id={comment.id}
                                            >
                                                <MenuItem
                                                    onClick={() => {
                                                        setActiveComment(
                                                            comment.id
                                                        )
                                                        setIsAddCommentOpen(
                                                            true
                                                        )
                                                        setCommentText(
                                                            comment.comments
                                                        )
                                                    }}
                                                >
                                                    Edit
                                                </MenuItem>
                                                <Divider />
                                                <MenuItem
                                                    onClick={() => {
                                                        setActiveComment(
                                                            comment.id
                                                        )
                                                        setIsDeleteCommentActive(
                                                            true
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
                                                    key={
                                                        doc.docfile +
                                                        doc.docname
                                                    }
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
                                                    <IconButton
                                                        sx={{ p: 0 }}
                                                        onClick={() => {
                                                            setActiveComment(
                                                                doc.id ?? ''
                                                            )
                                                            setIsDeleteCommentAttachmentActive(
                                                                true
                                                            )
                                                        }}
                                                    >
                                                        <DeleteOutlineOutlined
                                                            color="info"
                                                            fontSize="small"
                                                        />
                                                    </IconButton>
                                                </Stack>
                                            ))}
                                        </Stack>
                                    ) : null}
                                </Stack>
                            )
                        })}
                </Stack>
            </Stack>

            <CommentDrawer
                postComment={postComment}
                isAddCommentOpen={isAddCommentOpen}
                setIsAddCommentOpen={setIsAddCommentOpen}
                handleDocs={handleDocs}
                postProspectComment={postProspectComment}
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
        </>
    )
}
