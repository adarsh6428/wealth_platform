import {
    ArrowOutward,
    Close,
    ContentCopy,
    East,
    Star,
    StarRate,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Chip,
    Container,
    Dialog,
    IconButton,
    Link,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useAgentContext, useLoginStore } from 'src/providers'
import {
    BeltStars,
    EditorChoiceIcon,
    useAgentProfile,
    useAgentProfileBeltPerformance,
} from '..'

const getColorRank = (value: number) => {
    switch (true) {
        case value <= 5:
            return 'common.lightGreen'
        case value <= 10:
            return 'error.dark'
        case value > 10:
            return 'error.main'
        default:
            return 'error.main'
    }
}
export const AgentMainProfile = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { agentId } = useParams()
    const { loggedInData: userLoggedInData } = useLoginStore()
    const { agentDetails } = useAgentContext()
    const [isProfileDetailsDialogOpen, setIsProfileDetailsDialogOpen] =
        useState<boolean>(false)
    // TODO: To integrate for showing additional info on perf
    // const [contentShow, setContentShow] = useState<boolean>(false)
    // const { profilePerformanceRes } = useAgentProfile()
    const { productivityRank, totalAgents, prospectCount, agentReviewData } =
        useAgentProfile()
    const { apiBeltData, beltNameMap } = useAgentProfileBeltPerformance()

    const handleProfileDialogOpen = () => {
        setIsProfileDetailsDialogOpen(!isProfileDetailsDialogOpen)
    }

    // TODO: To integrate for showing additional info on perf
    // const handleContentShow = () => {
    //     setContentShow(!contentShow)
    // }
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
            <Container>
                <Card>
                    <Stack
                        flexDirection="row"
                        justifyContent="space-between"
                        gap={2}
                        padding={2}
                    >
                        <Stack
                            flexDirection="row"
                            flex={1}
                            alignItems="center"
                            gap={2}
                        >
                            <Box
                                component="img"
                                src={
                                    agentDetails?.userDocs.find(
                                        (doc) => doc.shortname === 'APP'
                                    )?.docpath ??
                                    '/assets/icons/addUserIcon.svg'
                                }
                                borderRadius="100%"
                                height={60}
                                width={60}
                                border="2px solid white"
                            />
                            <Stack>
                                <Typography
                                    variant="body1"
                                    fontWeight={700}
                                >{`${agentDetails?.firstName ?? ''} ${agentDetails?.lastName ?? ''}`}</Typography>
                                <Typography
                                    variant="body2"
                                    sx={{ opacity: '0.5', fontWeight: 300 }}
                                >
                                    {agentDetails?.arn ?? ''}
                                </Typography>
                            </Stack>
                        </Stack>
                        <IconButton
                            onClick={() =>
                                navigate(
                                    `/${userLoggedInData?.userid}/agent-profile/info`
                                )
                            }
                            aria-label="delete"
                        >
                            <East className="east-icon" />
                        </IconButton>
                    </Stack>
                </Card>
            </Container>
            <Container sx={{ my: 3 }}>
                {/*
                // TODO: To be added when integrate the Agent Profile Public Info
                <Box className="light-card">
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Stack flexDirection="row" gap={1} sx={{ pt: 0.5 }}>
                            <Public />
                            <Typography variant="h5">Public</Typography>
                        </Stack>
                        <Chip className="bg-green-btn" label="ON" />
                    </Stack>
                    <Stack className="content-between">
                        <Typography variant="body2" sx={{ fontSize: '14px' }}>
                            Useful to establish your credibility with potential
                            clients.
                        </Typography>
                        <Typography
                            variant="body2"
                            // onClick={() =>
                            //     navigate(
                            //         `/${userLoggedInData?.userid}/agent-profile/earning`
                            //     )
                            // }
                        >
                            <East className="east-icon" />
                        </Typography>
                    </Stack>
                </Box> */}
                <Stack>
                    <Stack className="content-between">
                        <Typography variant="h5">
                            Performance Ranking
                        </Typography>
                        <IconButton
                            onClick={() =>
                                navigate(
                                    `/${userLoggedInData?.userid}/agent-profile/performance-tier`
                                )
                            }
                        >
                            <East className="east-icon" />
                        </IconButton>
                    </Stack>
                    <Stack flexDirection="row">
                        <Box
                            component="img"
                            src="/assets/images/cone-left.svg"
                        />
                        <Card
                            sx={{
                                flex: 1,
                                minHeight: 140,
                                display: 'flex',
                                p: 2,
                                borderRadius: 3,
                                justifyContent: 'space-between',
                            }}
                            // onClick={() =>
                            //     navigate(
                            //         `/${userLoggedInData?.userid}/agent-profile/sales`
                            //     )
                            // }
                        >
                            <Stack justifyContent="space-between">
                                <Stack gap={0.5}>
                                    <EditorChoiceIcon
                                        color={beltNameMap[apiBeltData]?.color}
                                    />
                                    <Typography
                                        variant="h4"
                                        color={beltNameMap[apiBeltData]?.color}
                                    >
                                        {beltNameMap[apiBeltData]?.name}
                                    </Typography>
                                </Stack>
                                {/* <Typography
                                    variant="caption"
                                    sx={{ opacity: 0.5 }}
                                >
                                    {`Since ${format(new Date(agentDetails?.createdon ?? 0), 'd-MMM-yyyy')}`}
                                </Typography> */}
                            </Stack>
                            <BeltStars
                                color={beltNameMap[apiBeltData]?.color}
                            />
                        </Card>
                        <Box
                            component="img"
                            src="/assets/images/cone-right.svg"
                        />
                    </Stack>
                </Stack>
                {/*
                // TODO: Sales to be integrated
                <Stack className="content-between">
                    <Typography variant="h5">
                        This Month’s Sales Performance
                    </Typography>
                    <Typography
                        variant="body2"
                        // onClick={() =>
                        //     navigate(
                        //         `/${userLoggedInData?.userid}/agent-profile/performance-tier`
                        //     )
                        // }
                    >
                        <East className="east-icon" />
                    </Typography>
                </Stack>

                <Card
                    sx={{ p: 3 }}
                    // onClick={() =>
                    //     navigate(
                    //         `/${userLoggedInData?.userid}/agent-profile/sales`
                    //     )
                    // }
                >
                    <Box sx={{ textAlign: 'center', mb: -16 }}>
                        <SemiPerformanceProgress
                            size={280}
                            progressValue={
                                profilePerformanceRes?.performanceValue
                                    ? parseInt(
                                          profilePerformanceRes?.performanceValue ??
                                              0,
                                          10
                                      )
                                    : 0
                            }
                            maxValue={40}
                            thickness={2}
                        />
                    </Box>
                    <Box className="blackBoard-btn">
                        <Typography variant="h6">
                            {profilePerformanceRes?.performanceType}
                        </Typography>
                    </Box>
                    <Typography variant="h6">
                        Longest Sales Streak:{' '}
                        {profilePerformanceRes?.longestSalesStreak} days
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '11px' }}>
                        {profilePerformanceRes?.longestSalesStartDate} -{' '}
                        {profilePerformanceRes?.longestSalesEndDate} (
                        {differenceInDays(
                            new Date(
                                profilePerformanceRes?.longestSalesEndDate.replace(
                                    /(\d+)(st|nd|rd|th)/,
                                    '$1'
                                ) ?? ''
                            ),
                            new Date(
                                profilePerformanceRes?.longestSalesStartDate.replace(
                                    /(\d+)(st|nd|rd|th)/,
                                    '$1'
                                ) ?? ''
                            )
                        )}{' '}
                        daysago)
                    </Typography>
                </Card>

                <Stack className="content-between">
                    <Typography variant="h5">
                        This Month&apos;s Earnings
                    </Typography>
                    <Typography
                        variant="body2"
                        // onClick={() =>
                        //     navigate(
                        //         `/${userLoggedInData?.userid}/agent-profile/earning`
                        //     )
                        // }
                    >
                        <East className="east-icon" />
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

                <Stack className="content-between">
                    <Typography variant="h5">Badges</Typography>
                    <Typography variant="body2">
                        <East className="east-icon" />
                    </Typography>
                </Stack>

                <Card sx={{ p: 2 }}>
                    <Box className="badges-img-group">
                        <AvatarGroup>
                            <Avatar
                                alt="Remy Sharp"
                                src="https://picsum.photos/50/50"
                            />
                            <Avatar
                                alt="Remy Sharp"
                                src="https://picsum.photos/50/50"
                            />
                            <Avatar
                                alt="Remy Sharp"
                                src="https://picsum.photos/50/50"
                            />
                        </AvatarGroup>
                    </Box>
                    <Typography variant="body2">
                        You&apos;ve collected 3 so far
                    </Typography>
                </Card> */}
                <Stack className="content-between">
                    <Typography variant="h5">Productivity Rank</Typography>
                    <Typography variant="body2">
                        <Link href={`/${agentId}/productivity`}>
                            <East className="east-icon" />
                        </Link>
                    </Typography>
                </Stack>
                <Card sx={{ p: 2, borderRadius: 3 }} className="overview-card">
                    <Stack className="small-progress-item">
                        <Star
                            sx={{
                                color: getColorRank(
                                    productivityRank?.rank ?? 0
                                ),
                            }}
                        />
                        <Stack
                            flexDirection="row"
                            gap={0.5}
                            alignItems="flex-end"
                        >
                            <Typography
                                sx={{
                                    color: getColorRank(
                                        productivityRank?.rank ?? 0
                                    ),
                                    fontWeight: 900,
                                    fontSize: '36px',
                                }}
                            >
                                #{productivityRank?.rank}
                            </Typography>
                            <Typography
                                variant="h6"
                                sx={{ paddingBottom: 1, paddingLeft: 1 }}
                            >
                                / {totalAgents}
                            </Typography>
                        </Stack>
                    </Stack>
                    {/* <Box className="leaderBoard-btn">
                        <Typography variant="body2" className="btn-txt">
                            You&apos;re currently in GOLD league
                        </Typography>
                    </Box> */}
                </Card>
                {/*
                // TODO: Integrate the Targets 
                <Stack
                    className="content-between"
                    // onClick={() =>
                    //     navigate(
                    //         `/${userLoggedInData?.userid}/agent-profile/goals`
                    //     )
                    // }
                >
                    <Typography variant="h5">Ongoing Targets</Typography>
                    <Typography variant="body2">
                        <East className="east-icon" />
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

                <Grid item xs={6}>
                    <Box className="overview-card-container">
                        <Stack className="overview-card-title">
                            <Typography variant="h6">
                                Other Promotional Rewards
                            </Typography>
                            <EastOutlined className="blue-icon" />
                        </Stack>
                        <Card className="overview-card">
                            <Chip
                                className="overview-chip"
                                label="FIXED BONUS"
                            />
                            <Typography fontWeight={700}>
                                Sell 30 more policies to earn a bonus of
                                ₹20,000!
                            </Typography>
                            <BorderLinearProgress
                                variant="determinate"
                                value={70}
                            />
                            <Typography variant="body2" className="small-text">
                                7 SOLD
                            </Typography>
                            <Divider className="divider" />
                            <Chip
                                className="overview-chip"
                                label="CHANCE TO WIN AN INTERNATIONAL TRIP"
                            />
                            <Typography fontWeight={700}>
                                Complete 20 SIP transactions this year to earn a
                                chance for a trip to Bangkok.
                            </Typography>
                            <BorderLinearProgress
                                variant="determinate"
                                value={40}
                            />
                            <Typography variant="body2" className="small-text">
                                4 SOLD
                            </Typography>
                        </Card>
                    </Box>
                </Grid> */}
                <Stack className="content-between">
                    <Typography variant="h5">Prospects</Typography>
                    <Typography
                        variant="body2"
                        onClick={() =>
                            navigate(
                                `/sell?tab=STARTNEW&start-new-tab=prospects`
                            )
                        }
                    >
                        <East className="east-icon" />
                    </Typography>
                </Stack>
                <Card sx={{ p: 2, borderRadius: 3 }}>
                    <Stack>
                        <Typography variant="h4">{prospectCount}</Typography>
                        <Typography variant="body2" sx={{ fontSize: '14px' }}>
                            Prospects assigned
                        </Typography>
                    </Stack>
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
                        <East className="east-icon" />
                    </Typography>
                </Stack>
                <Card sx={{ p: 2, borderRadius: 3 }}>
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Typography variant="h5">
                            {' '}
                            {agentReviewData?.ratingCategory}!
                        </Typography>
                        <Stack
                            flexDirection="row"
                            alignItems="flex-end"
                            justifyContent="space-between"
                            gap={0.5}
                        >
                            <StarRate sx={{ color: '#75FF93' }} />
                            <Typography variant="h5">
                                {agentReviewData?.ratingPer}
                            </Typography>
                            <Typography variant="body2">
                                / {agentReviewData?.ratingTotalPer}
                            </Typography>
                        </Stack>
                    </Stack>
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Typography
                            variant="body2"
                            color={theme.palette.common.lightgrey}
                        >
                            {agentReviewData?.totalRatingThisMonth} more reviews
                            this month.
                        </Typography>
                        <Chip
                            label={agentReviewData?.ratingGraph}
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
                {/* 
                <Stack
                    className="content-between"
                    // onClick={() =>
                    //     navigate(
                    //         `/${userLoggedInData?.userid}/agent-profile/reports`
                    //     )
                    // }
                >
                    <Typography variant="h5">
                        Sales / Earnings Reports
                    </Typography>
                    <Typography variant="body2">
                        <East className="east-icon" />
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
                </Card> */}
                {/* <Stack className="content-between">
                    <Typography variant="h5">
                        Sales / Earnings Reports
                    </Typography>
                    <Typography variant="body2">
                        <East className="east-icon" />
                    </Typography>
                </Stack>
                <Grid container spacing={1}>
                    <Grid xs={6} item>
                        <Card sx={{ p: 2, borderRadius: 3 }}>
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
                        <Card sx={{ p: 2, borderRadius: 3 }}>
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
                        <Card sx={{ p: 2, borderRadius: 3 }}>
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
                        <Card sx={{ p: 2, borderRadius: 3 }}>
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
                </Grid> */}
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

                <Box>
                    <Typography
                        variant="body1"
                        sx={{ fontWeight: 700, mt: 2, fontSize: '11px' }}
                    >
                        THIS INCLUDES
                    </Typography>

                    <Stack flexDirection="row" gap={1} py={0.5}>
                        <Box
                            component="img"
                            src="/assets/icons/new_releases.svg"
                        />
                        <Typography pt={0.2}>Contact Info</Typography>
                    </Stack>

                    <Stack flexDirection="row" gap={1} py={0.5}>
                        <Box
                            component="img"
                            src="/assets/icons/new_releases.svg"
                        />
                        <Typography pt={0.2}>Sales Rank</Typography>
                    </Stack>

                    <Stack flexDirection="row" gap={1} py={0.5}>
                        <Box
                            component="img"
                            src="/assets/icons/new_releases.svg"
                        />
                        <Typography pt={0.2}>Star Ratings</Typography>
                    </Stack>

                    <Stack flexDirection="row" gap={1} py={0.5}>
                        <Box
                            component="img"
                            src="/assets/icons/new_releases.svg"
                        />
                        <Typography pt={0.2}>Reviews</Typography>
                    </Stack>
                </Box>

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

            {/*
            // TODO: To be integrated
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
                <Box mt={2} sx={{ textAlign: 'center' }}>
                    <Button
                        sx={{ color: '#33BADD', background: 'none' }}
                        onClick={handleContentShow}
                    >
                        CLOSE
                    </Button>
                </Box>
            </Dialog> */}
        </AgentProfileStyles>
    )
}

const AgentProfileStyles = styled(Box)(({ theme }) => ({
    '.overview-card-container': {
        marginTop: theme.spacing(2.5),
        '&.nomargin': {
            margin: 0,
        },
        '& .overview-card-title': {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: theme.spacing(0.5),
        },
    },
    '.blue-icon': {
        color: theme.palette.info.light,
    },
    '.content-between': {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: theme.spacing(3),
        marginBottom: theme.spacing(0.5),
    },
    '.overview-card': {
        padding: theme.spacing(2),
        '.small-progress-item': {
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing(1),
            lineHeight: 1,
        },
        '.small-progress-data': {
            fontSize: '20px',
            lineHeight: 1,
        },
        '.small-text': {
            marginTop: theme.spacing(1),
            fontSize: '11px',
            fontWeight: 700,
        },
        '.overview-chip': {
            background: '#185A27',
            fontSize: '11px',
            fontWeight: 700,
            marginBottom: theme.spacing(1.5),
        },
        '& .divider': {
            marginTop: theme.spacing(2),
            marginBottom: theme.spacing(2),
        },
    },

    '.leaderBoard-btn': {
        borderRadius: theme.spacing(6),
        padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
        border: `1px solid ${theme.palette.common.brightYellow}`,
        background: '#352600',
        marginTop: theme.spacing(1),
        '& .btn-txt': {
            textAlign: 'center',
            color: theme.palette.common.brightYellow,
        },
    },
    '.blackBoard-btn': {
        borderRadius: theme.spacing(6),
        padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
        background: theme.palette.primary.dark,
        textAlign: 'center',
        marginBottom: theme.spacing(2),
    },
    '.badges-img-group': {
        display: 'flex',
        justifyContent: 'flex-start',
        marginBottom: theme.spacing(1),
    },
    '.bg-green-btn': {
        padding: '5px 15px',
        borderRadius: '38px',
        background: '#185A27',
    },
    '.east-icon': {
        color: theme.palette.info.light,
    },
    '.light-card': {
        backgroundColor: theme.palette.primary.dark,
        borderRadius: '12px',
        padding: theme.spacing(2),
        marginBottom: theme.spacing(3),
    },
}))

// const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
//     height: 5,
//     borderRadius: 5,
//     marginTop: theme.spacing(1.5),
//     maxWidth: '300px',
//     [`&.${linearProgressClasses.colorPrimary}`]: {
//         backgroundColor: '#1B4753',
//     },
//     [`& .${linearProgressClasses.bar}`]: {
//         borderRadius: 5,
//         backgroundColor: '#F59E0B',
//     },
// }))
