import {
    DeleteOutlineOutlined,
    FeedbackOutlined,
    MoreVert,
    OpenInFullOutlined,
    TextSnippetOutlined,
    WestOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    DialogTitle,
    Divider,
    Drawer,
    IconButton,
    Menu,
    MenuItem,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { format } from 'date-fns'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useGlobalContext, useLoginStore } from 'src/providers'
import {
    DeleteCommentAttachmentDialog,
    DeleteCommentDialog,
    ViewDocBeforeUpload,
} from '../Home'
import { AddNewNotes } from './AddNewNotes'
import { useCustomerNote } from './Hooks'

export const CustomerNotes = () => {
    const navigate = useNavigate()
    const [readNotification, setReadNotification] = useState(false)
    const [activeBtn, setActiveBtn] = useState('UNREAD')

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
    const theme = useTheme()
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
        postCustomerNote,
        commentText,
        docs,
        setCurrentViewDoc,
        addNoteSuccess,
        setAddNoteSuccess,
    } = useCustomerNote()

    const dateFormat = (createdOn: string) => {
        if (new Date(createdOn).getDate() === new Date().getDate()) {
            return 'Today'
        }
        if (new Date(createdOn).getDate() === new Date().getDate() - 1) {
            return 'Yesterday'
        }
        return format(new Date(createdOn), 'dd MMM')
    }

    useEffect(() => {
        setOpenMenu('')
    }, [isAddCommentOpen, setOpenMenu])

    return (
        <>
            <Header
                options={{
                    text: {
                        title: 'Customer Notes',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <Box p={2}>
                <Stack flexDirection="row" gap={2}>
                    <Button
                        sx={{
                            background:
                                activeBtn === 'UNREAD' ? '#0A5F75' : '#1A2A30',
                        }}
                        onClick={() => {
                            setReadNotification(false)
                            setActiveBtn('UNREAD')
                        }}
                    >
                        New Note
                    </Button>
                    <Button
                        sx={{
                            background:
                                activeBtn === 'ALL' ? '#0A5F75' : '#1A2A30',
                        }}
                        onClick={() => {
                            setReadNotification(true)
                            setActiveBtn('ALL')
                        }}
                    >
                        View Notes ({prospectComments?.length})
                    </Button>
                </Stack>
            </Box>

            {readNotification ? (
                <Stack direction="column" gap={2} px={2.5}>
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
                                <>
                                    <Stack
                                        key={
                                            comment.createdOn + comment.comments
                                        }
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
                                                        openMenu === comment.id
                                                    }
                                                    onClose={
                                                        handleCommentMenuClose
                                                    }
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
                                                {comment.lstdocument.map(
                                                    (doc) => (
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
                                                                    openFilePreview(
                                                                        {
                                                                            files: [
                                                                                {
                                                                                    id: 'userDocId',
                                                                                    path: doc.docfile,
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
                                                                {doc.docname}
                                                            </Typography>
                                                            <IconButton
                                                                sx={{ p: 0 }}
                                                                onClick={() => {
                                                                    setActiveComment(
                                                                        doc.id ??
                                                                            ''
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
                                                    )
                                                )}
                                            </Stack>
                                        ) : null}
                                    </Stack>
                                    <Divider />
                                </>
                            )
                        })}
                </Stack>
            ) : (
                <Box sx={{ px: 2 }}>
                    <Typography variant="h5">
                        Record items here for yourself and other agents.
                    </Typography>
                    <Card sx={{ p: 2, mt: 2 }}>
                        <Stack flexDirection="row" gap={2}>
                            <Stack flexDirection="row" gap={1}>
                                <FeedbackOutlined sx={{ opacity: 0.5 }} />
                                <Box>
                                    <Typography variant="h6">
                                        Feedback
                                    </Typography>
                                    <Typography
                                        sx={{ fontSize: '11px', opacity: 0.5 }}
                                    >
                                        Comments, concerns, suggestions.
                                    </Typography>
                                </Box>
                            </Stack>
                            <Stack flexDirection="row" gap={1}>
                                <TextSnippetOutlined sx={{ opacity: 0.5 }} />
                                <Box>
                                    <Typography variant="h6">
                                        Obeservations
                                    </Typography>
                                    <Typography
                                        sx={{ fontSize: '11px', opacity: 0.5 }}
                                    >
                                        Preferences, needs, interactions.
                                    </Typography>
                                </Box>
                            </Stack>
                        </Stack>
                    </Card>
                    <Button
                        fullWidth
                        sx={{ mt: 5 }}
                        onClick={() => setIsAddCommentOpen(true)}
                    >
                        ADD NEW NOTE
                    </Button>
                </Box>
            )}

            <AddNewNotes
                postComment={postComment}
                isAddCommentOpen={isAddCommentOpen}
                setIsAddCommentOpen={setIsAddCommentOpen}
                handleDocs={handleDocs}
                postCustomerNote={postCustomerNote}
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

            <Drawer
                anchor="right"
                open={addNoteSuccess}
                onClose={() => setAddNoteSuccess(false)}
                PaperProps={{
                    sx: {
                        width: '100%',
                        maxWidth: '520px',
                        background: theme.palette.background.default,
                    },
                }}
            >
                <Box
                    sx={{
                        position: 'relative',
                        height: '100vh',
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    <DialogTitle
                        component={Stack}
                        direction="row"
                        alignItems="center"
                        gap={2}
                        justifyContent="space-between"
                        position="sticky"
                        top={0}
                        zIndex={100}
                        border={0}
                        sx={{ background: theme.palette.background.paper }}
                    >
                        <IconButton onClick={() => setAddNoteSuccess(false)}>
                            <WestOutlined />
                        </IconButton>
                    </DialogTitle>

                    <Box
                        sx={{
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            px: 3,
                        }}
                    >
                        <Box sx={{ textAlign: 'center' }}>
                            <Box
                                component="img"
                                src="/assets/icons/success-btn.svg"
                            />
                            <Typography variant="h5" pt={2}>
                                Your note has been added successfully!
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Drawer>
        </>
    )
}
