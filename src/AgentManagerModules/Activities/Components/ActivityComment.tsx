import { AddCommentOutlined } from '@mui/icons-material'
import { Drawer, IconButton, Stack, Typography } from '@mui/material'
import { format, isToday, isYesterday } from 'date-fns'
import { useAgentManagerStore } from 'src/providers'
import { IActivitySidebar } from '..'
import { useActivityComment } from '../Hooks/useActivityComment'

export const ActivityComment = ({
    activity,
}: {
    activity: IActivitySidebar
}) => {
    const { activityComments, isAddCommentOpen, setIsAddCommentOpen } =
        useActivityComment({ activity })
    const { agentLoggedInData } = useAgentManagerStore()
    const userId = agentLoggedInData?.userid

    const dateFormat = (createdOn: string) => {
        const createdOnDate = createdOn.split('Z')[0]
        if (isToday(new Date(createdOn))) {
            return 'Today'
        }
        if (isYesterday(new Date(createdOn))) {
            return 'Yesterday'
        }
        return format(new Date(createdOnDate), 'dd MMM')
    }

    return (
        <Stack direction="column" gap={2} mt={3}>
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
                    const time = format(
                        new Date(comment.createdOn.split('Z')[0]),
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
                                    <Typography fontSize={11} variant="body2">
                                        {dateFormat(comment.createdOn)}
                                        {', '}
                                        {time}
                                        {/* {date()} {time} */}
                                    </Typography>
                                    {/* <IconButton
                                        onClick={(e) =>
                                            handleCommentMenuOpen(e, comment.id)
                                        }
                                        sx={{ p: 0 }}
                                    >
                                        <MoreVert
                                            sx={{
                                                color: 'info.light',
                                            }}
                                        />
                                    </IconButton> */}
                                    {/* <Menu
                                        anchorEl={commentMenuAnchorEl}
                                        open={openMenu === comment.id}
                                        onClose={handleCommentMenuClose}
                                        id={comment.id}
                                    >
                                        <MenuItem
                                            onClick={() => {
                                                setActiveComment(comment.id)
                                                setIsAddCommentOpen(true)
                                                setCommentText(comment.comments)
                                            }}
                                        >
                                            Edit
                                        </MenuItem>
                                        <Divider />
                                        <MenuItem
                                            onClick={() => {
                                                setActiveComment(comment.id)
                                                setIsDeleteCommentActive(true)
                                            }}
                                        >
                                            Delete
                                        </MenuItem>
                                    </Menu> */}
                                </Stack>
                            </Stack>
                            <Typography
                                variant="body2"
                                sx={{ wordWrap: 'break-word' }}
                            >
                                {comment.comments}
                            </Typography>
                        </Stack>
                    )
                })}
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
                <Typography>sdada</Typography>
            </Drawer>
        </Stack>
    )
}
