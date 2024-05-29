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
import { SetStateAction, useState } from 'react'
import { useGlobalContext, useLoginStore } from 'src/providers'
import { IComments, Nullable } from 'src/utilities'

export const Comments = ({
    activityComments,
    setIsAddCommentOpen,
    setIsDeleteCommentAttachmentActive,
    setIsDeleteCommentActive,
    setActiveComment,
    setCommentText,
}: {
    activityComments: Nullable<IComments[]>
    setIsAddCommentOpen: React.Dispatch<SetStateAction<boolean>>
    setIsDeleteCommentAttachmentActive: React.Dispatch<SetStateAction<boolean>>
    setIsDeleteCommentActive: React.Dispatch<SetStateAction<boolean>>
    setActiveComment: React.Dispatch<SetStateAction<string>>
    setCommentText: React.Dispatch<SetStateAction<string>>
}) => {
    const { openFilePreview } = useGlobalContext()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const userId = userLoggedInData?.userid
    const [commentMenuAnchorEl, setCommentMenuAnchorEl] =
        useState<null | HTMLElement>(null)
    const [openMenu, setOpenMenu] = useState<string>('')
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
                {activityComments
                    ?.sort((a, b) => {
                        const dateA = new Date(
                            a.updatedon !== '' ? a.updatedon : a.createdOn
                        ).getTime()
                        const dateB = new Date(
                            b.updatedon !== '' ? b.updatedon : b.createdOn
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
                                                comment?.updatedon !== ''
                                                    ? comment?.updatedon
                                                    : comment?.createdOn
                                            )}
                                            {', '}
                                            {time}
                                            {/* {date()} {time} */}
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
                                            anchorEl={commentMenuAnchorEl}
                                            open={openMenu === comment.id}
                                            onClose={handleCommentMenuClose}
                                            id={comment.id}
                                        >
                                            <MenuItem
                                                onClick={() => {
                                                    setActiveComment(comment.id)
                                                    setIsAddCommentOpen(true)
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
                                                    setActiveComment(comment.id)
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
                                                    onClick={() => {
                                                        setActiveComment(
                                                            doc.id ?? ''
                                                        )
                                                        setIsDeleteCommentAttachmentActive(
                                                            true
                                                        )
                                                    }}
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
