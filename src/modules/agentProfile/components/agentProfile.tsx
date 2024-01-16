import {
    ArrowOutward,
    CheckCircle,
    Close,
    ContentCopy,
    East,
    InfoOutlined,
    NavigateNext,
    StarRate,
} from '@mui/icons-material'
import {
    Avatar,
    Box,
    Button,
    Card,
    Chip,
    Container,
    Dialog,
    Divider,
    Grid,
    IconButton,
    List,
    ListItem,
    ListItemAvatar,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header, PerformanceProgress } from 'src/components'
import { SemiPerformanceProgress } from 'src/components/common/SemiProgress'
import { useLoginStore } from 'src/providers'

export const AgentMainProfile = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { userLoggedInData } = useLoginStore()
    const [isProfileDetailsDialogOpen, setIsProfileDetailsDialogOpen] =
        useState<boolean>(false)
    const [contentShow, setContentShow] = useState<boolean>(false)

    const handleProfileDialogOpen = () => {
        setIsProfileDetailsDialogOpen(!isProfileDetailsDialogOpen)
    }

    const handleContentShow = () => {
        setContentShow(!contentShow)
    }

    return (
        <AgentProfileStyles>
            <Header
                options={{
                    text: {
                        title: 'My Profile',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Card>
                <List sx={{ p: 0 }}>
                    <ListItem
                        secondaryAction={
                            <IconButton edge="end" aria-label="delete">
                                <East />
                            </IconButton>
                        }
                        onClick={handleProfileDialogOpen}
                    >
                        <ListItemButton>
                            <ListItemAvatar>
                                <Avatar
                                    sx={{
                                        bgcolor: theme.palette.primary.dark,
                                        color: theme.palette.primary
                                            .contrastText,
                                    }}
                                />
                            </ListItemAvatar>
                            <ListItemText
                                primary="Santosh Vijay Kumar"
                                secondary="ARN: 39413-139310A"
                            />
                        </ListItemButton>
                    </ListItem>
                </List>
            </Card>
            <Container sx={{ mt: 3 }}>
                <Card sx={{ p: 3 }}>
                    <Box sx={{ textAlign: 'center', mb: -16 }}>
                        <SemiPerformanceProgress
                            size={280}
                            progressValue={26}
                            maxValue={40}
                            thickness={2}
                        />
                    </Box>
                    <Typography variant="h6">
                        Longest Sales Streak: 5 days
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '11px' }}>
                        ARN: 39413-139310A
                    </Typography>
                </Card>

                <Stack className="content-between">
                    <Typography variant="h5">
                        This Month&apos;s Earnings
                    </Typography>
                    <Typography variant="body2">
                        <East />
                    </Typography>
                </Stack>
                <Card sx={{ p: 2 }}>
                    <Stack>
                        <Typography variant="h4">₹34,230</Typography>
                        <Typography variant="body2" sx={{ fontSize: '14px' }}>
                            Total Earnings
                        </Typography>
                    </Stack>
                </Card>

                <Stack
                    className="content-between"
                    onClick={() =>
                        navigate(
                            `/${userLoggedInData?.userid}/agent-profile/goals`
                        )
                    }
                >
                    <Typography variant="h5">Ongoing Goals</Typography>
                    <Typography variant="body2">
                        <East />
                    </Typography>
                </Stack>
                <Card sx={{ p: 2 }}>
                    <List className="progress-list" disablePadding>
                        <ListItem
                            secondaryAction={
                                <IconButton edge="end" aria-label="delete">
                                    <NavigateNext />
                                </IconButton>
                            }
                        >
                            <ListItemIcon>
                                <Box
                                    component="img"
                                    src="/assets/icons/clock_loader_40.svg"
                                />
                            </ListItemIcon>
                            <ListItemText primary="Training and Certifications" />
                        </ListItem>
                        <Divider />
                        <ListItem
                            secondaryAction={
                                <IconButton edge="end" aria-label="delete">
                                    <NavigateNext />
                                </IconButton>
                            }
                        >
                            <ListItemIcon>
                                <Box
                                    component="img"
                                    src="/assets/icons/clock_loader_60.svg"
                                />
                            </ListItemIcon>
                            <ListItemText primary="Average Premium Increase" />
                        </ListItem>
                        <Divider />
                        <ListItem
                            secondaryAction={
                                <IconButton edge="end" aria-label="delete">
                                    <NavigateNext />
                                </IconButton>
                            }
                        >
                            <ListItemIcon>
                                <CheckCircle color="success" />
                            </ListItemIcon>
                            <ListItemText primary="Cross-Selling Objective" />
                        </ListItem>
                    </List>
                </Card>

                <Stack
                    className="content-between"
                    onClick={() =>
                        navigate(
                            `/${userLoggedInData?.userid}/agent-profile/ratings`
                        )
                    }
                >
                    <Typography variant="h5">Rating From Clients</Typography>
                    <Typography variant="body2">
                        <East />
                    </Typography>
                </Stack>
                <Card sx={{ p: 2 }}>
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Typography variant="h5">Excellent!</Typography>
                        <Stack
                            flexDirection="row"
                            alignItems="flex-end"
                            justifyContent="space-between"
                            gap={0.5}
                        >
                            <StarRate />
                            <Typography variant="h5">4.7</Typography>
                            <Typography variant="body2">/ 5</Typography>
                        </Stack>
                    </Stack>
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Typography
                            variant="body2"
                            color={theme.palette.common.lightgrey}
                        >
                            4 more reviews this month.
                        </Typography>
                        <Chip
                            label="0.4"
                            variant="outlined"
                            icon={
                                <ArrowOutward
                                    sx={{ color: theme.palette.common.white }}
                                />
                            }
                            sx={{ mt: 1 }}
                        />
                    </Stack>
                </Card>

                <Stack
                    className="content-between"
                    onClick={() =>
                        navigate(
                            `/${userLoggedInData?.userid}/agent-profile/reports`
                        )
                    }
                >
                    <Typography variant="h5">
                        Sales / Earnings Reports
                    </Typography>
                    <Typography variant="body2">
                        <East />
                    </Typography>
                </Stack>
                <Card sx={{ p: 2 }}>
                    <Typography variant="h5">2 New Reports Ready</Typography>

                    <Typography variant="h6" sx={{ mt: 2 }}>
                        Sep &apos;23 - Monthly Sales
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '14px' }}>
                        Auto-generated yesterday
                    </Typography>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="h6" sx={{ mt: 2 }}>
                        Sep&apos; 23 - Average Premium Increase Goal Commisions
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '14px' }}>
                        Auto-generated 23rd Sep, 23
                    </Typography>
                </Card>

                <Stack className="content-between">
                    <Typography variant="h5">
                        Sales / Earnings Reports
                    </Typography>
                    <Typography variant="body2">
                        <East />
                    </Typography>
                </Stack>
                <Grid container spacing={1}>
                    <Grid xs={6} item>
                        <Card sx={{ p: 2 }}>
                            <Stack alignItems="center" gap={1}>
                                <PerformanceProgress
                                    progressValue={34}
                                    maxValue={100}
                                    size={120}
                                    isBlock
                                    showMaxValue
                                    background={theme.palette.common.white}
                                />
                                <Stack alignItems="center">
                                    <Typography
                                        variant="body1"
                                        sx={{ fontWeight: 700 }}
                                    >
                                        Renewals
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ mt: 0.3 }}
                                    >
                                        Could be better
                                    </Typography>
                                </Stack>
                                <InfoOutlined
                                    color="info"
                                    onClick={handleContentShow}
                                />
                            </Stack>
                        </Card>
                    </Grid>
                    <Grid xs={6} item>
                        <Card sx={{ p: 2 }}>
                            <Stack alignItems="center" gap={1}>
                                <PerformanceProgress
                                    progressValue={83}
                                    maxValue={100}
                                    size={120}
                                    isBlock
                                    showMaxValue
                                    background={theme.palette.common.white}
                                />
                                <Stack alignItems="center">
                                    <Typography
                                        variant="body1"
                                        sx={{ fontWeight: 700 }}
                                    >
                                        Redemptions
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ mt: 0.3 }}
                                    >
                                        Excellent
                                    </Typography>
                                </Stack>
                                <InfoOutlined
                                    color="info"
                                    onClick={handleContentShow}
                                />
                            </Stack>
                        </Card>
                    </Grid>
                    <Grid xs={6} item>
                        <Card sx={{ p: 2 }}>
                            <Stack alignItems="center" gap={1}>
                                <PerformanceProgress
                                    progressValue={79}
                                    maxValue={100}
                                    size={120}
                                    isBlock
                                    showMaxValue
                                    background={theme.palette.common.white}
                                />
                                <Stack alignItems="center">
                                    <Typography
                                        variant="body1"
                                        sx={{ fontWeight: 700 }}
                                    >
                                        Persistency
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ mt: 0.3 }}
                                    >
                                        Good
                                    </Typography>
                                </Stack>
                                <InfoOutlined
                                    color="info"
                                    onClick={handleContentShow}
                                />
                            </Stack>
                        </Card>
                    </Grid>
                    <Grid xs={6} item>
                        <Card sx={{ p: 2 }}>
                            <Stack alignItems="center" gap={1}>
                                <PerformanceProgress
                                    progressValue={63}
                                    maxValue={100}
                                    size={120}
                                    isBlock
                                    showMaxValue
                                    background={theme.palette.common.white}
                                />
                                <Stack alignItems="center">
                                    <Typography
                                        variant="body1"
                                        sx={{ fontWeight: 700 }}
                                    >
                                        Claims
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ mt: 0.3 }}
                                    >
                                        Good
                                    </Typography>
                                </Stack>
                                <InfoOutlined
                                    color="info"
                                    onClick={handleContentShow}
                                />
                            </Stack>
                        </Card>
                    </Grid>
                </Grid>
            </Container>

            <Dialog
                open={isProfileDetailsDialogOpen}
                onClose={handleProfileDialogOpen}
                PaperProps={{ style: { padding: theme.spacing(3) } }}
            >
                <Stack
                    sx={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                    }}
                >
                    <Typography variant="h5">
                        Share contact info & performance stats!
                    </Typography>
                    <IconButton onClick={handleProfileDialogOpen}>
                        <Close />
                    </IconButton>
                </Stack>
                <Typography variant="body2" sx={{ fontSize: '14px', mt: 2 }}>
                    Useful to establish your credibility with potential clients.
                </Typography>

                <Typography
                    variant="body1"
                    sx={{ fontWeight: 700, mt: 2, fontSize: '11px' }}
                >
                    THIS INCLUDES
                </Typography>

                <Typography variant="body1" sx={{ mt: 2, lineHeight: 1.7 }}>
                    Note - This shareable profile link would not contain any
                    details about your billables and commissions.
                </Typography>

                <Button
                    variant="contained"
                    sx={{ mt: 2, textTransform: 'lowercase' }}
                    endIcon={<ContentCopy />}
                >
                    https://wealth-right...
                </Button>
                <Button
                    sx={{ mt: 2, color: theme.palette.common.white }}
                    variant="outlined"
                >
                    SEND VIA WHATSAPP
                </Button>
                <Button
                    sx={{ mt: 2, color: theme.palette.common.white }}
                    variant="text"
                    onClick={() =>
                        navigate(
                            `/${userLoggedInData?.userid}/agent-profile/details`
                        )
                    }
                >
                    SEE PREVIEW
                </Button>
            </Dialog>

            <Dialog
                open={contentShow}
                onClose={handleContentShow}
                PaperProps={{
                    style: {
                        padding: theme.spacing(3),
                        borderRadius: theme.spacing(2),
                        background: theme.palette.primary.dark,
                    },
                }}
            >
                <Typography variant="body2">Performance Metric</Typography>
                <Typography variant="h4" sx={{ mt: 2 }}>
                    Renewals
                </Typography>
                <Typography variant="h6" sx={{ mt: 2 }}>
                    What is &apos;Renewal Score&apos;?
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                    Renewal Score is a critical metric that predicts whether
                    clients will renew their insurance policies or investments.
                    It reflects client satisfaction and impacts your long-term
                    earnings.
                </Typography>
                <Typography variant="h6" sx={{ mt: 2 }}>
                    Deciding Factors:
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                    Factors influencing your Renewal Score include client
                    satisfaction, claims history, consistent payments, sound
                    financial advice, and product performance.
                </Typography>
            </Dialog>
        </AgentProfileStyles>
    )
}

const AgentProfileStyles = styled(Box)(({ theme }) => ({
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: theme.spacing(3),
        marginBottom: theme.spacing(0.5),
    },
}))
