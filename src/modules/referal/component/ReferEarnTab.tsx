import { MoreVert, NavigateNext, WestOutlined } from '@mui/icons-material'
import { TabContext, TabList } from '@mui/lab'
import {
    Box,
    Card,
    DialogTitle,
    Divider,
    Drawer,
    IconButton,
    Stack,
    Tab,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

export const ReferEarnTab = () => {
    const theme = useTheme()
    const [searchParam, setSearchParam] = useSearchParams()
    const [selectedTab, setSelectedTab] = useState<
        'pending' | 'active' | 'rejected'
    >(
        (searchParam.get('start-new-tab') as
            | 'pending'
            | 'active'
            | 'rejected') || 'pending'
    )
    // const [commentMenuAnchorEl, setCommentMenuAnchorEl] =
    //     useState<null | HTMLElement>(null)
    // const [openMenu, setOpenMenu] = useState<string>(1)

    // const handleCommentMenuOpen = (
    //     event: React.MouseEvent<HTMLButtonElement>,
    //     menuId: string
    // ) => {
    //     setCommentMenuAnchorEl(event.currentTarget)
    //     setOpenMenu(menuId)
    // }

    // const handleCommentMenuClose = () => {
    //     setCommentMenuAnchorEl(null)
    //     setOpenMenu('')
    // }

    const [detailInfo, setDetailInfo] = useState(false)

    return (
        <>
            <TabContext value={selectedTab}>
                <TabList
                    onChange={(_, value) => {
                        setSelectedTab(value)
                        const newParams = new URLSearchParams(searchParam)
                        newParams.set('start-new-tab', value)
                        setSearchParam(newParams, { replace: true })
                    }}
                    textColor="secondary"
                    TabIndicatorProps={{
                        sx: {
                            display: 'none',
                        },
                    }}
                    sx={{
                        '.MuiTabs-flexContainer': {
                            pt: 2,
                            gap: 2,
                            pb: 0,
                        },
                        '.MuiTab-root': {
                            color: 'common.white',
                            textTransform: 'inherit',
                            flex: 0.35,
                            fontSize: 14,
                            fontWeight: 700,
                            borderRadius: 20,
                        },
                        width: '100%',
                        overflow: 'scroll',
                    }}
                >
                    <Tab
                        sx={{
                            backgroundColor:
                                selectedTab === 'pending'
                                    ? 'info.main'
                                    : 'primary.dark',
                        }}
                        label="Pending (3)"
                        value="pending"
                        aria-expanded="false"
                        aria-label="Toggle menu"
                    />
                    <Tab
                        sx={{
                            backgroundColor:
                                selectedTab === 'active'
                                    ? 'info.main'
                                    : 'primary.dark',
                        }}
                        label="Active (3)"
                        value="active"
                        aria-expanded="false"
                        aria-label="Toggle menu"
                    />

                    <Tab
                        sx={{
                            backgroundColor:
                                selectedTab === 'rejected'
                                    ? 'info.main'
                                    : 'primary.dark',
                        }}
                        label="Rejected (3)"
                        value="rejected"
                        aria-expanded="false"
                        aria-label="Toggle menu"
                    />
                </TabList>

                <Stack pt={2} direction="column" gap={2}>
                    {selectedTab === 'pending' && (
                        <Card sx={{ p: 2, borderRadius: '16px' }}>
                            <Typography fontWeight={700} py={1}>
                                Arjun Sengupta
                            </Typography>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Box>
                                    <Typography
                                        variant="body2"
                                        sx={{ opacity: '50%' }}
                                    >
                                        Point of Sales
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ opacity: '50%' }}
                                    >
                                        Invited on 12-Jan-24
                                    </Typography>
                                </Box>
                                <Stack
                                    flexDirection="row"
                                    gap={2}
                                    sx={{ color: theme.palette.info.light }}
                                >
                                    <Typography fontWeight={700}>
                                        Remind
                                    </Typography>
                                    <MoreVert fontWeight={700} />
                                    {/* <Box>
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
                                        anchorEl={commentMenuAnchorEl}
                                        open={openMenu === comment?.id}
                                        onClose={handleCommentMenuClose}
                                        id={comment?.id}
                                    >
                                        <MenuItem
                                        // onClick={() => {
                                        //     setActiveComment(comment?.id)
                                        //     setIsAddCommentOpen(true)
                                        //     setCommentText(
                                        //         comment?.comments
                                        //     )
                                        // }}
                                        >
                                            Edit
                                        </MenuItem>
                                    </Menu>
                                </Box> */}
                                </Stack>
                            </Stack>
                        </Card>
                    )}

                    {selectedTab === 'active' && (
                        <Card sx={{ p: 2, borderRadius: '16px' }}>
                            <Box
                                sx={{
                                    backgroundColor:
                                        theme.palette.common.darkGreen,
                                    width: 'fit-content',
                                    px: 2,
                                    py: 1,
                                    borderRadius: 100,
                                }}
                            >
                                <Typography sx={{ fontWeight: 700 }}>
                                    ACTIVE
                                </Typography>
                            </Box>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                py={1}
                            >
                                <Typography fontWeight={700}>
                                    Arjun Sengupta
                                </Typography>
                                <Stack flexDirection="row" gap={2}>
                                    <Typography fontWeight={700}>
                                        {' '}
                                        + ₹5,600
                                    </Typography>
                                    <NavigateNext
                                        sx={{ color: theme.palette.info.light }}
                                        onClick={() => setDetailInfo(true)}
                                    />
                                </Stack>
                            </Stack>
                            <Box>
                                <Typography
                                    variant="body2"
                                    sx={{ opacity: '50%' }}
                                >
                                    Point of Sales
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{ opacity: '50%', py: 0.5 }}
                                >
                                    Invited on 12-Jan-24
                                </Typography>
                            </Box>
                        </Card>
                    )}

                    {selectedTab === 'rejected' && (
                        <Card sx={{ p: 2, borderRadius: '16px' }}>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                py={1}
                            >
                                <Typography fontWeight={700}>
                                    Arjun Sengupta
                                </Typography>
                                <Typography
                                    variant="body2"
                                    sx={{ opacity: '50%', py: 0.5 }}
                                >
                                    12-Jan-24
                                </Typography>
                            </Stack>

                            <Typography variant="body2" sx={{ opacity: '50%' }}>
                                Point of Sales
                            </Typography>

                            <Divider sx={{ my: 2 }} />

                            <Typography
                                sx={{
                                    textAlign: 'center',
                                    fontWeight: 700,
                                    color: theme.palette.info.light,
                                }}
                            >
                                INVITE AGAIN
                            </Typography>
                        </Card>
                    )}
                </Stack>
            </TabContext>
            <Drawer
                anchor="right"
                open={detailInfo}
                onClose={() => setDetailInfo(false)}
                PaperProps={{
                    sx: {
                        width: '100%',
                        maxWidth: '520px',
                        background: theme.palette.background.default,
                    },
                }}
            >
                <Box sx={{ position: 'relative', height: '100Vh' }}>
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
                        <IconButton onClick={() => setDetailInfo(false)}>
                            <WestOutlined />
                        </IconButton>
                        <Typography>Varun Shrinivas Venugopal</Typography>
                    </DialogTitle>

                    <Box sx={{ p: 3 }}>
                        <Card
                            sx={{
                                py: 2.5,
                                px: 2,
                                borderRadius: 2,
                                // backgroundColor: theme.palette.common.darkBlue,
                            }}
                        >
                            <Typography variant="h5">₹5,600</Typography>
                            <Typography mt={1} sx={{ opacity: '50%' }}>
                                Your commission
                            </Typography>
                        </Card>
                        <Box>
                            <Typography variant="h5" sx={{ my: 2 }}>
                                Varun’s Sales
                            </Typography>

                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ my: 2 }}
                            >
                                <Typography>Health Insurance</Typography>
                                <Typography fontWeight={700}>
                                    ₹1,20,000
                                </Typography>
                            </Stack>
                            <Divider />

                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ my: 2 }}
                            >
                                <Typography>Life Insurance</Typography>
                                <Typography fontWeight={700}>
                                    ₹60,000
                                </Typography>
                            </Stack>
                            <Divider />

                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ my: 2 }}
                            >
                                <Typography>Motor Insurance</Typography>
                                <Typography fontWeight={700}>
                                    ₹30,000
                                </Typography>
                            </Stack>
                            <Divider />

                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ my: 2 }}
                            >
                                <Typography>Mutual Funds</Typography>
                                <Typography fontWeight={700}>
                                    ₹60,000
                                </Typography>
                            </Stack>
                            <Divider />

                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                sx={{ my: 2 }}
                            >
                                <Typography>Total</Typography>
                                <Typography fontWeight={700}>
                                    ₹2,80,000
                                </Typography>
                            </Stack>
                        </Box>
                    </Box>
                </Box>
            </Drawer>
        </>
    )
}
