import {
    ArrowOutward,
    CheckCircle,
    EastOutlined,
    InfoOutlined,
    NavigateNext,
    Star,
} from '@mui/icons-material'
import {
    Avatar,
    AvatarGroup,
    Box,
    Button,
    Card,
    Chip,
    Divider,
    Grid,
    IconButton,
    LinearProgress,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Stack,
    Typography,
    linearProgressClasses,
    styled,
    useTheme,
} from '@mui/material'
import { PerformanceProgress } from 'src/components'
import { SemiPerformanceProgress } from 'src/components/common/SemiProgress'

export const ProfileOverview = () => {
    const theme = useTheme()

    return (
        <ProfileOverviewStyles>
            <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                    <Box className="overview-card-container nomargin">
                        <Stack className="overview-card-title">
                            <Typography className="title">
                                This Month&apos;s Sales Performance
                            </Typography>
                        </Stack>
                        <Card className="overview-card overview-card-center">
                            <SemiPerformanceProgress
                                size={250}
                                progressValue={26}
                                maxValue={40}
                                thickness={2}
                            />

                            <Button className="sales-performance-btn">
                                BLACK BELT
                            </Button>
                            <Box className="sales-perf-text-container">
                                <Typography variant="h6">
                                    Longest Sales Streak: 5 days
                                </Typography>
                                <Typography className="light-text">
                                    12th Sep 23 - 17th Sep 23 (4 days ago)
                                </Typography>
                            </Box>
                        </Card>
                    </Box>
                </Grid>
                <Grid item xs={6}>
                    <Box className="overview-card-container nomargin">
                        <Stack className="overview-card-title">
                            <Typography className="title">
                                Progress on Goals
                            </Typography>
                        </Stack>
                    </Box>
                    <Card className="overview-card">
                        <Stack className="progress-item">
                            <Typography className="progress-data">1</Typography>
                            / 3
                        </Stack>
                        <Typography className="text">Goals Acheived</Typography>
                        <List className="progress-list">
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
                                    <CheckCircle className="green-icon" />
                                </ListItemIcon>
                                <ListItemText primary="Cross-Selling Objective" />
                            </ListItem>
                        </List>
                    </Card>
                </Grid>
            </Grid>

            <Box className="overview-card-container">
                <Stack className="overview-card-title">
                    <Typography className="title">
                        Performance Metrics
                    </Typography>
                </Stack>
                <Grid container spacing={2}>
                    <Grid item xs={3}>
                        <Card className="overview-card performance-card">
                            <PerformanceProgress
                                progressValue={35}
                                maxValue={100}
                                showMaxValue
                            />
                            <Box textAlign="center">
                                <Typography>Renewals</Typography>
                                <Typography className="overview-font-sm">
                                    Could be better
                                </Typography>
                            </Box>
                            <InfoOutlined className="blue-icon" />
                        </Card>
                    </Grid>
                    <Grid item xs={3}>
                        <Card className="overview-card performance-card">
                            <PerformanceProgress
                                progressValue={65}
                                maxValue={100}
                                showMaxValue
                            />
                            <Box textAlign="center">
                                <Typography>Redemptions</Typography>
                                <Typography className="overview-font-sm">
                                    Excellent
                                </Typography>
                            </Box>
                            <InfoOutlined className="blue-icon" />
                        </Card>
                    </Grid>
                    <Grid item xs={3}>
                        <Card className="overview-card performance-card">
                            <PerformanceProgress
                                progressValue={65}
                                maxValue={100}
                                showMaxValue
                            />
                            <Box textAlign="center">
                                <Typography>Persistency</Typography>
                                <Typography className="overview-font-sm">
                                    Good
                                </Typography>
                            </Box>
                            <InfoOutlined className="blue-icon" />
                        </Card>
                    </Grid>
                    <Grid item xs={3}>
                        <Card className="overview-card performance-card">
                            <PerformanceProgress
                                progressValue={63}
                                maxValue={100}
                                showMaxValue
                            />
                            <Box textAlign="center">
                                <Typography>Claims</Typography>
                                <Typography className="overview-font-sm">
                                    Good
                                </Typography>
                            </Box>
                            <InfoOutlined className="blue-icon" />
                        </Card>
                    </Grid>
                </Grid>
            </Box>

            <Box>
                <Grid container spacing={2}>
                    <Grid item xs={6}>
                        <Box className="overview-card-container">
                            <Stack className="overview-card-title">
                                <Typography className="title">
                                    Leaderboard
                                </Typography>
                                <EastOutlined className="blue-icon" />
                            </Stack>
                            <Card className="overview-card">
                                <Stack className="small-progress-item">
                                    <Star />
                                    <Stack
                                        flexDirection="row"
                                        gap={0.5}
                                        alignItems="flex-end"
                                    >
                                        <Typography className="small-progress-data">
                                            #2
                                        </Typography>
                                        / 13
                                    </Stack>
                                </Stack>
                                <Box className="leaderBoard-btn">
                                    <Typography className="btn-txt">
                                        You&apos;re currently in GOLD league
                                    </Typography>
                                </Box>
                            </Card>
                        </Box>

                        <Box className="overview-card-container">
                            <Stack className="overview-card-title">
                                <Typography className="title">
                                    Badges
                                </Typography>
                                <EastOutlined className="blue-icon" />
                            </Stack>
                            <Card className="overview-card">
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
                            </Card>
                        </Box>

                        <Box className="overview-card-container">
                            <Stack className="overview-card-title">
                                <Typography className="title">
                                    Rating From Clients
                                </Typography>
                            </Stack>
                            <Card className="overview-card">
                                <Stack className="rating-container">
                                    <Stack>
                                        <Typography variant="h5">
                                            Excellent
                                        </Typography>
                                        <Typography className="light-text">
                                            4 more reviews this month.
                                        </Typography>
                                    </Stack>
                                    <Stack gap={1} alignItems="flex-end">
                                        <Stack className="small-progress-item">
                                            <Star />
                                            <Stack
                                                flexDirection="row"
                                                gap={0.5}
                                                alignItems="flex-end"
                                            >
                                                <Typography className="small-progress-data">
                                                    1
                                                </Typography>
                                                / 3
                                            </Stack>
                                        </Stack>
                                        <Chip
                                            className="outlined-chip"
                                            variant="outlined"
                                            label="0.4"
                                            icon={<ArrowOutward />}
                                        />
                                    </Stack>
                                </Stack>
                            </Card>
                        </Box>
                    </Grid>
                    <Grid item xs={6}>
                        <Box className="overview-card-container">
                            <Stack className="overview-card-title">
                                <Typography className="title">
                                    Other Promotional Rewards
                                </Typography>
                                <EastOutlined className="blue-icon" />
                            </Stack>
                            <Card className="overview-card">
                                <Chip
                                    className="overview-chip"
                                    label="FIXED BONUS"
                                />
                                <Typography variant="body2">
                                    Sell 30 more policies to earn a bonus of
                                    ₹20,000!
                                </Typography>
                                <BorderLinearProgress
                                    variant="determinate"
                                    value={70}
                                />
                                <Typography className="small-text">
                                    7 SOLD
                                </Typography>
                                <Divider className="divider" />
                                <Chip
                                    className="overview-chip"
                                    label="CHANCE TO WIN AN INTERNATIONAL TRIP"
                                />
                                <Typography variant="body2">
                                    Complete 20 SIP transactions this year to
                                    earn a chance for a trip to Bangkok.
                                </Typography>
                                <BorderLinearProgress
                                    variant="determinate"
                                    value={40}
                                />
                                <Typography className="small-text">
                                    4 SOLD
                                </Typography>
                            </Card>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </ProfileOverviewStyles>
    )
}

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
    height: 5,
    borderRadius: 5,
    marginTop: theme.spacing(1.5),
    maxWidth: '300px',
    [`&.${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: '#1B4753',
    },
    [`& .${linearProgressClasses.bar}`]: {
        borderRadius: 5,
        backgroundColor: '#F59E0B',
    },
}))

const ProfileOverviewStyles = styled(Box)(({ theme }) => ({
    '.overview-card-container': {
        marginTop: theme.spacing(2.5),
        '&.nomargin': {
            margin: 0,
        },
        '& .overview-card-title': {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: theme.spacing(0.5),
            '& .title': {
                fontSize: '18px',
                fontWeight: 700,
            },
        },
    },
    '.overview-card': {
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
        '.progress-item': {
            flexDirection: 'row',
            alignItems: 'flex-end',
            gap: theme.spacing(1.5),
            marginBottom: theme.spacing(0.5),
        },
        '.progress-data': {
            fontSize: '32px',
            fontWeight: 700,
            lineHeight: 1,
        },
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
        '& .divider': {
            marginTop: theme.spacing(2),
            marginBottom: theme.spacing(2),
        },
        '.progress-list': {
            marginTop: theme.spacing(1),
        },
    },
    '.badges-img-group': {
        display: 'flex',
        justifyContent: 'flex-start',
        marginBottom: theme.spacing(1),
    },
    '.light-text': {
        color: theme.palette.common.lightgrey,
        fontSize: '14px',
    },
    '.rating-container': {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    '.outlined-chip': {
        width: 'min-content',
        borderColor: '#5ecc76',
        '& svg': {
            fill: '#5ecc76',
        },
    },
    '.leaderBoard-btn': {
        borderRadius: theme.spacing(6),
        padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
        border: '1px solid #FFB800',
        background: '#352600',
        marginTop: theme.spacing(1),
        '& .btn-txt': {
            textAlign: 'center',
            fontSize: '14px',
            fontWeight: '400',
            color: '#FFB800;',
        },
    },
    '.performance-card': {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(1.5),
    },
    '.overview-card-center': {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
    },
    '.sales-performance-btn': {
        background: '#268653',
        marginTop: theme.spacing(-16),
    },
    '.sales-perf-text-container': {
        marginTop: theme.spacing(2),
    },
    '.blue-icon': {
        color: theme.palette.info.light,
    },
    '.green-icon': {
        color: '#5ecc76',
    },
}))
