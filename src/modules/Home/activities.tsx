import {
    AddCommentOutlined,
    ArrowBack,
    ArrowForward,
    AttachFile,
    FlagOutlined,
    HelpOutline,
    MoreVert,
    PhoneOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Dialog,
    DialogTitle,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Stack,
    TextField,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { DarkPaper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { activities, pendingActivities } from './dummyData'

export const Activities = () => {
    const { isMobile } = useViewPort()
    const [dialogOpen, setDialogOpen] = useState(false)
    const [currentactivitie, setCurrentActivitie] = useState('')
    const [takeActionDrawer, setTakeActionDrawer] = useState(false)
    const [addComment, setAddComment] = useState(false)

    const handleCallButtonClick = (ele: string | undefined) => {
        if (ele) {
            window.location.href = `tel:${ele}`
        }
    }

    return (
        <ActivitiesStyled direction="column">
            <Box sx={{ gap: 2, display: 'grid' }}>
                {/* <Calender /> */}
                {activities.map((item) => (
                    <Card
                        key={item.label}
                        className="card"
                        onClick={() => {
                            setDialogOpen(true)
                            setCurrentActivitie(item.label)
                        }}
                    >
                        <Divider
                            sx={{
                                border: '2px solid',
                                borderColor: 'common.white',
                            }}
                        />
                        <Stack width="100%">
                            <Box display="flex" justifyContent="space-between">
                                <Typography variant="overline">
                                    {item.label}
                                </Typography>
                                <Box component="img" src={item.icon} />
                            </Box>
                            <Typography variant="body2">
                                {item.value}
                            </Typography>
                        </Stack>
                    </Card>
                ))}

                <Box display="flex">
                    <MoreVert />
                    <Typography variant="h5" fontWeight={800}>
                        Pending ({pendingActivities.length})
                    </Typography>
                </Box>
                {pendingActivities.map((item, index) => (
                    <Card
                        key={item.label}
                        className="card"
                        onClick={() => {
                            setDialogOpen(true)
                            setCurrentActivitie(item.label)
                        }}
                    >
                        <Divider
                            sx={{
                                border: '2px solid',
                                borderColor: 'common.white',
                            }}
                        />
                        <Stack width="100%">
                            <Box display="flex" justifyContent="space-between">
                                <Typography variant="overline">
                                    {item.label}
                                </Typography>
                                <Box component="img" src={item.icon} />
                            </Box>
                            <Typography variant="body2">
                                {item.value}
                            </Typography>
                        </Stack>
                    </Card>
                ))}
            </Box>
            <Dialog
                maxWidth="md"
                fullScreen={isMobile}
                fullWidth
                PaperComponent={DarkPaper}
                open={dialogOpen}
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
                    sx={{ background: '#0F172A', px: 2 }}
                >
                    <IconButton onClick={() => setDialogOpen(false)}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h6" className="text-content">
                        Activity Details
                    </Typography>
                    <IconButton>
                        <HelpOutline />
                    </IconButton>
                </DialogTitle>
                {activities.map(
                    (item) =>
                        item.label === currentactivitie && (
                            <Box key={item.label} sx={{ padding: '15px' }}>
                                <Box>
                                    <Box sx={{ padding: '10px' }}>
                                        <Stack
                                            flexDirection="row"
                                            justifyContent="space-between"
                                        >
                                            <Typography>
                                                22ND AUG
                                                <ArrowForward
                                                    sx={{
                                                        marginBottom: '-6px',
                                                    }}
                                                />
                                                26TH AUG, 2023
                                            </Typography>
                                            <Typography>2 days left</Typography>
                                        </Stack>
                                    </Box>

                                    <Card
                                        sx={{
                                            padding: '15px',
                                            margin: '10px 0',
                                            borderRadius: '12px',
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                marginBottom: '10px',
                                            }}
                                        >
                                            <Stack
                                                flexDirection="row"
                                                justifyContent="space-between"
                                            >
                                                <Box
                                                    sx={{
                                                        background: '#1B4753',
                                                        borderRadius: '40px',
                                                        padding: '5px 15px',
                                                    }}
                                                >
                                                    <Typography>
                                                        {
                                                            item?.activitiesInfo
                                                                ?.status
                                                        }
                                                    </Typography>
                                                </Box>
                                                <Stack
                                                    flexDirection="row"
                                                    gap={0.5}
                                                    sx={{
                                                        background: '#E7615B',
                                                        borderRadius: '4px',
                                                        padding: '5px 10px',
                                                    }}
                                                >
                                                    <FlagOutlined />
                                                    <Typography>
                                                        {
                                                            item?.activitiesInfo
                                                                ?.priority
                                                        }
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        </Box>
                                        {item.label === 'Policy Renewal' && (
                                            <Box>
                                                <Box>
                                                    <Typography
                                                        variant="h4"
                                                        fontWeight={800}
                                                    >
                                                        {
                                                            item?.activitiesInfo
                                                                ?.title
                                                        }
                                                    </Typography>
                                                    <Typography
                                                        sx={{
                                                            padding: '5px 0',
                                                        }}
                                                    >
                                                        {
                                                            item?.activitiesInfo
                                                                ?.discription
                                                        }
                                                    </Typography>
                                                </Box>
                                                <Stack
                                                    flexDirection="row"
                                                    justifyContent="space-between"
                                                >
                                                    <Box>
                                                        <Typography
                                                            fontWeight={700}
                                                        >
                                                            {
                                                                item
                                                                    ?.activitiesInfo
                                                                    ?.name
                                                            }
                                                        </Typography>
                                                        <Typography>
                                                            {
                                                                item
                                                                    ?.activitiesInfo
                                                                    ?.mobileNo
                                                            }
                                                        </Typography>
                                                    </Box>
                                                    <IconButton
                                                        sx={{
                                                            background:
                                                                '#00BF4D',
                                                            color: '#fffff',
                                                        }}
                                                        onClick={() =>
                                                            handleCallButtonClick(
                                                                item
                                                                    ?.activitiesInfo
                                                                    ?.mobileNo
                                                            )
                                                        }
                                                    >
                                                        <PhoneOutlined />
                                                    </IconButton>
                                                </Stack>

                                                <Box sx={{ padding: '10px 0' }}>
                                                    <Stack
                                                        flexDirection="row"
                                                        justifyContent="space-between"
                                                    >
                                                        <Box>
                                                            <Typography
                                                                fontWeight={700}
                                                            >
                                                                {
                                                                    item
                                                                        ?.activitiesInfo
                                                                        ?.assureNo
                                                                }
                                                            </Typography>
                                                            <Typography
                                                                sx={{
                                                                    padding:
                                                                        '3px 0',
                                                                }}
                                                            >
                                                                {
                                                                    item
                                                                        ?.activitiesInfo
                                                                        ?.uuidNo
                                                                }
                                                            </Typography>
                                                        </Box>
                                                        <Box
                                                            component="img"
                                                            src={
                                                                item
                                                                    ?.activitiesInfo
                                                                    ?.assurImg
                                                            }
                                                        />
                                                    </Stack>
                                                </Box>

                                                <Box>
                                                    <Typography>
                                                        Expiry:
                                                        {
                                                            item?.activitiesInfo
                                                                ?.expiryDate
                                                        }
                                                    </Typography>
                                                    <Typography>
                                                        Renewal Amount: ₹
                                                        {
                                                            item?.activitiesInfo
                                                                ?.renewalAmount
                                                        }
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        )}

                                        {item.label ===
                                            'NEW LEARNING MATERIAL' && (
                                            <Box>
                                                <Box>
                                                    <Typography
                                                        variant="h4"
                                                        fontWeight={800}
                                                    >
                                                        {
                                                            item?.activitiesInfo
                                                                ?.title
                                                        }
                                                    </Typography>
                                                    <Typography
                                                        sx={{
                                                            padding: '5px 0',
                                                        }}
                                                    >
                                                        {
                                                            item?.activitiesInfo
                                                                ?.discription
                                                        }
                                                    </Typography>
                                                </Box>
                                                <Stack
                                                    flexDirection="row"
                                                    sx={{ paddingTop: '20px' }}
                                                >
                                                    <Typography
                                                        fontWeight={700}
                                                    >
                                                        {
                                                            item?.activitiesInfo
                                                                ?.skill
                                                        }
                                                    </Typography>
                                                    <Box
                                                        component="img"
                                                        src={
                                                            item?.activitiesInfo
                                                                ?.Img
                                                        }
                                                    />
                                                </Stack>
                                                <Box
                                                    sx={{
                                                        paddingTop: '4px',
                                                        width: '80%',
                                                    }}
                                                >
                                                    <Typography>
                                                        {
                                                            item?.activitiesInfo
                                                                ?.skillDiscription
                                                        }
                                                    </Typography>
                                                </Box>
                                                <Box>
                                                    <Typography
                                                        sx={{
                                                            color: '#D7824F',
                                                            fontSize: '12px',
                                                            fontWeight: '700',
                                                            padding: '8px 0',
                                                        }}
                                                    >
                                                        MANUALLY Assigned TO YOU
                                                        by manager
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        )}

                                        {item.label === 'Client’s Birthday' && (
                                            <Box>
                                                <Box
                                                    sx={{
                                                        paddingBottom: '20px',
                                                        paddingTop: '5px',
                                                    }}
                                                >
                                                    <Typography
                                                        variant="h4"
                                                        fontWeight={800}
                                                    >
                                                        {item?.label}
                                                    </Typography>
                                                </Box>
                                                <Stack
                                                    flexDirection="row"
                                                    justifyContent="space-between"
                                                >
                                                    <Box>
                                                        <Typography
                                                            fontWeight={700}
                                                        >
                                                            {
                                                                item
                                                                    ?.activitiesInfo
                                                                    ?.name
                                                            }
                                                        </Typography>
                                                        <Typography>
                                                            {
                                                                item
                                                                    ?.activitiesInfo
                                                                    ?.mobileNo
                                                            }
                                                        </Typography>
                                                    </Box>
                                                    <IconButton
                                                        sx={{
                                                            background:
                                                                '#00BF4D',
                                                            color: '#fffff',
                                                        }}
                                                        onClick={() =>
                                                            handleCallButtonClick(
                                                                item
                                                                    ?.activitiesInfo
                                                                    ?.mobileNo
                                                            )
                                                        }
                                                    >
                                                        <PhoneOutlined />
                                                    </IconButton>
                                                </Stack>

                                                <Box sx={{ padding: '10px 0' }}>
                                                    <Typography
                                                        fontWeight={700}
                                                    >
                                                        Turned{' '}
                                                        {
                                                            item?.activitiesInfo
                                                                ?.age
                                                        }{' '}
                                                        today
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        )}
                                    </Card>
                                </Box>
                                <Box sx={{ padding: '10px' }}>
                                    <Stack
                                        flexDirection="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            fontWeight={700}
                                            paddingTop="5px"
                                        >
                                            Commments
                                        </Typography>
                                        <IconButton
                                            onClick={() => setAddComment(true)}
                                        >
                                            <AddCommentOutlined
                                                sx={{ color: '#33BADD' }}
                                            />
                                        </IconButton>
                                    </Stack>
                                </Box>
                                <Box sx={{ padding: '10px' }}>
                                    <Stack
                                        flexDirection="row"
                                        justifyContent="space-between"
                                    >
                                        <Typography
                                            fontWeight={700}
                                            paddingTop="8px"
                                        >
                                            You
                                        </Typography>
                                        <Stack flexDirection="row" gap={1}>
                                            <Typography
                                                sx={{ paddingTop: '8px' }}
                                            >
                                                Today
                                            </Typography>
                                            <IconButton>
                                                <MoreVert
                                                    sx={{ color: '#33BADD' }}
                                                />
                                            </IconButton>
                                        </Stack>
                                    </Stack>
                                    <Box>
                                        <Typography>
                                            Called Arjun, seemed hesitant to
                                            make payment by this week.
                                        </Typography>
                                    </Box>
                                </Box>
                                <Drawer
                                    open={addComment}
                                    onClose={() => setAddComment(false)}
                                    anchor="bottom"
                                    sx={{
                                        zIndex: '1500',
                                    }}
                                    PaperProps={{
                                        style: {
                                            borderRadius: '20px',
                                            margin: '16px',
                                        },
                                    }}
                                >
                                    <Card>
                                        <TextField
                                            InputProps={{
                                                endAdornment: <AttachFile />,
                                                sx: {
                                                    position: 'sticky',
                                                },
                                            }}
                                            fullWidth
                                        />
                                    </Card>
                                </Drawer>
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        bottom: '0',
                                        left: 0,
                                        right: 0,
                                        p: 2,
                                    }}
                                >
                                    <Button
                                        fullWidth
                                        onClick={() =>
                                            setTakeActionDrawer(true)
                                        }
                                    >
                                        TAKE ACTION
                                    </Button>
                                </Box>
                                <Drawer
                                    open={takeActionDrawer}
                                    onClose={() => setTakeActionDrawer(false)}
                                    anchor="bottom"
                                    sx={{
                                        zIndex: '1500',
                                    }}
                                    PaperProps={{
                                        style: {
                                            borderRadius: '20px',
                                            margin: '16px',
                                        },
                                    }}
                                >
                                    <Box p={2}>
                                        <List>
                                            <Box sx={{ textAlign: 'center' }}>
                                                <Typography
                                                    sx={{
                                                        fontWeight: '800',
                                                        fontSize: '20px',
                                                    }}
                                                >
                                                    Take Action
                                                </Typography>
                                            </Box>
                                            <ListItem disablePadding>
                                                <ListItemButton
                                                    sx={{
                                                        textAlign: 'center',
                                                        color: '#33BADD',
                                                        fontWeight: '700',
                                                    }}
                                                >
                                                    <ListItemText primary="SEND PAYMENT LINK TO CUSTOMER" />
                                                </ListItemButton>
                                            </ListItem>
                                            <ListItem disablePadding>
                                                <ListItemButton
                                                    sx={{
                                                        textAlign: 'center',
                                                        color: '#33BADD',
                                                        fontWeight: '700',
                                                    }}
                                                >
                                                    <ListItemText primary="COPY PAYMENT LINK TO CLIPBOARD" />
                                                </ListItemButton>
                                            </ListItem>
                                            <ListItem disablePadding>
                                                <ListItemButton
                                                    sx={{
                                                        textAlign: 'center',
                                                        color: '#33BADD',
                                                        fontWeight: '700',
                                                    }}
                                                >
                                                    <ListItemText primary="REGISTER PAYMENT - CASH / CHEQUE" />
                                                </ListItemButton>
                                            </ListItem>
                                            <ListItem disablePadding>
                                                <ListItemButton
                                                    sx={{
                                                        textAlign: 'center',
                                                        color: '#F15959',
                                                        fontWeight: '700',
                                                    }}
                                                    onClick={() =>
                                                        setTakeActionDrawer(
                                                            false
                                                        )
                                                    }
                                                >
                                                    <ListItemText primary="CLOSE POLICY" />
                                                </ListItemButton>
                                            </ListItem>
                                        </List>
                                    </Box>
                                </Drawer>
                            </Box>
                        )
                )}
            </Dialog>
        </ActivitiesStyled>
    )
}
const ActivitiesStyled = styled(Stack)(({ theme }) => ({
    marginTop: theme.spacing(2),
    gap: theme.spacing(1),
    paddingBottom: theme.spacing(5),
    '.card': {
        padding: theme.spacing(2),
        display: 'flex',
        gap: 10,
    },
    '.bg-dialog-title': {},
}))
