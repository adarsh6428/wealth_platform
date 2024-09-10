import { yupResolver } from '@hookform/resolvers/yup'
import {
    AddReactionOutlined,
    Close,
    DomainVerification,
    Done,
    KeyboardArrowRightOutlined,
    Outbox,
    QuizOutlined,
} from '@mui/icons-material'
import {
    Timeline,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
    TimelineItem,
    timelineItemClasses,
    TimelineSeparator,
} from '@mui/lab'

import {
    Box,
    Button,
    Card,
    CircularProgress,
    Container,
    Drawer,
    IconButton,
    LinearProgress,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Stack,
    styled,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import {
    ButtonContainer,
    DropDown,
    Header,
    PhoneInput,
    TextInput,
} from 'src/components'
import { useLoginStore } from 'src/providers'
import { onBoardAgentSchema } from 'src/utilities'
import { useRefer } from '../hooks'
import { ReferEarnTab } from './ReferEarnTab'

export const ReferEarn = () => {
    const navigate = useNavigate()
    const theme = useTheme()
    const [isAddCommentOpen, setIsAddCommentOpen] = useState(false)
    const [isHowWorks, setIsHowWorks] = useState(false)
    const [inviteSent, setInviteSent] = useState(false)
    const {
        referData,
        useSaveAgentUserData,
        roleMasterData,
        getRoleMasterData,
    } = useRefer()
    const { loggedInData: userLoggedInData } = useLoginStore()

    const referEarnTabForm = useForm()
    const totalAgent =
        (referData?.activeAgentsNeeded ?? 0) + (referData?.activeAgents ?? 0)

    const saveUserDataForm = useForm({
        defaultValues: {
            name: '',
            phone: '',
            email: '',
            role: '',
            loggedUserID: userLoggedInData?.userid,
        },
        resolver: yupResolver(onBoardAgentSchema),
    })

    const handleFormSubmit = saveUserDataForm.handleSubmit((data) => {
        const nameParts = data.name?.split(' ')
        useSaveAgentUserData.mutate(
            {
                firstName: nameParts[0] ?? '',
                middlename:
                    nameParts.length > 2
                        ? nameParts.slice(1, -1).join(' ')
                        : '',
                lastName:
                    nameParts.length > 1 ? nameParts[nameParts.length - 1] : '',
                fullname: data.name,
                mobileNumber: data.phone,
                emailId: data.email,
                roleCode: data.role,
                loggedUserID: userLoggedInData?.userid ?? '',
                pageName: 'AgentReferral',
                referredBy: userLoggedInData?.userid,
            },
            {
                onSuccess: () => {
                    setIsHowWorks(false)
                    setInviteSent(true)
                    saveUserDataForm.reset()
                },
            }
        )
    })

    return (
        <AgentProfileStyles>
            <Header
                options={{
                    text: {
                        title: 'Refer & Earn',
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Container>
                {referData && (
                    <Card sx={{ padding: 2, mt: 2 }}>
                        <Stack
                            flexDirection="row"
                            justifyContent="space-between"
                            onClick={() => setIsAddCommentOpen(true)}
                        >
                            <Stack flexDirection="row" gap={2}>
                                <QuizOutlined />
                                <Typography variant="h6">
                                    See how it works
                                </Typography>
                            </Stack>
                            <KeyboardArrowRightOutlined />
                        </Stack>
                    </Card>
                )}
                <Card
                    sx={{
                        backgroundColor: theme.palette.primary.dark,
                        padding: 2,
                        borderRadius: 2,
                        my: 2.5,
                    }}
                >
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Box>
                            <Typography
                                sx={{ fontSize: '24px', fontWeight: 800 }}
                            >
                                ₹{referData?.commissionAmount ?? 0}
                            </Typography>
                        </Box>
                        <Box>
                            <Typography
                                sx={{ fontSize: '11px', fontWeight: 400 }}
                            >
                                From
                            </Typography>
                            <Typography
                                sx={{ fontSize: '11px', fontWeight: 400 }}
                            >
                                {referData?.activeAgents ?? 0} Agents
                            </Typography>
                        </Box>
                    </Stack>

                    <Typography pt={1}>Deferred Overrides</Typography>

                    <Card sx={{ padding: 2, borderRadius: '10px', mt: 2 }}>
                        <Typography>
                            {referData?.activeAgentsNeeded ?? 10} more active
                            agents needed to open up commission withdrawals.
                        </Typography>
                        <LinearProgress
                            variant="determinate"
                            value={
                                ((referData?.activeAgents ?? 0) / totalAgent) *
                                100
                            }
                            sx={{ mt: 2, p: 0.5 }}
                        />
                    </Card>
                </Card>
                {!referData && (
                    <Card sx={{ py: 2.5, px: 2, borderRadius: 2 }}>
                        <Box
                            sx={{
                                textAlign: 'center',
                                padding: '25px',
                                backgroundColor: theme.palette.info.dark,
                                width: '74px',
                                height: '74px',
                                margin: 'auto',
                                borderRadius: '100%',
                            }}
                        >
                            <AddReactionOutlined />
                        </Box>
                        <Typography
                            sx={{
                                p: 3,
                                textAlign: 'center',
                                fontWeight: 800,
                                fontSize: 18,
                            }}
                        >
                            Invite agents and earn <br /> commissions from their
                            sales.
                        </Typography>
                        <Button fullWidth onClick={() => setIsHowWorks(true)}>
                            INVITE NEW AGENT
                        </Button>
                        <Typography
                            sx={{
                                pt: 2,
                                textAlign: 'center',
                                fontWeight: 700,
                                color: theme.palette.info.light,
                            }}
                            onClick={() => setIsAddCommentOpen(true)}
                        >
                            SEE HOW IT WORKS
                        </Typography>
                    </Card>
                )}

                {/* Other Model */}
                {referData && (
                    <FormProvider {...referEarnTabForm}>
                        <ReferEarnTab referData={referData} />
                    </FormProvider>
                )}
            </Container>
            <ButtonContainer sx={{ position: 'fixed', bottom: 0 }}>
                <Button fullWidth onClick={() => setIsHowWorks(true)}>
                    INVITE NEW AGENT
                </Button>
            </ButtonContainer>
            <Drawer
                anchor="right"
                open={isAddCommentOpen}
                onClose={() => setIsAddCommentOpen(false)}
                PaperProps={{
                    sx: {
                        width: '100%',
                        maxWidth: '520px',
                        background: theme.palette.background.default,
                    },
                }}
            >
                <Box sx={{ position: 'relative', height: '85Vh' }}>
                    <Header
                        options={{
                            text: {
                                title: 'How It Works',
                            },

                            iconAction: {
                                primary: () => setIsAddCommentOpen(false),
                            },
                        }}
                    />
                    <Container>
                        <Timeline
                            sx={{
                                [`& .${timelineItemClasses.root}:before`]: {
                                    flex: 0,
                                    p: 0,
                                    paddingLeft: 1,
                                },
                                padding: 0,
                            }}
                        >
                            <TimelineItem>
                                <TimelineSeparator>
                                    <TimelineDot color="primary">
                                        <IconButton
                                            sx={{
                                                width: '50px',
                                                height: '50px',
                                                fontWeight: 700,
                                            }}
                                        >
                                            1
                                        </IconButton>
                                    </TimelineDot>
                                    <TimelineConnector />
                                </TimelineSeparator>
                                <TimelineContent sx={{ py: '12px', px: 2 }}>
                                    <Typography variant="h6" component="span">
                                        Spread The Word
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ opacity: 0.5, lineHeight: 1.7 }}
                                    >
                                        Tell other potential agents about the
                                        app&apos;s benefits.
                                    </Typography>
                                </TimelineContent>
                            </TimelineItem>
                            <TimelineItem>
                                <TimelineSeparator>
                                    <TimelineConnector />
                                    <TimelineDot color="primary">
                                        <IconButton
                                            sx={{
                                                width: '50px',
                                                height: '50px',
                                                fontWeight: 700,
                                            }}
                                        >
                                            2
                                        </IconButton>
                                    </TimelineDot>
                                    <TimelineConnector />
                                </TimelineSeparator>
                                <TimelineContent sx={{ py: '12px', px: 2 }}>
                                    <Typography variant="h6" component="span">
                                        Invite Agents From Your App
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ opacity: 0.5, lineHeight: 2 }}
                                    >
                                        Your app sends them a unique link when
                                        you invite them on this platform.
                                    </Typography>
                                </TimelineContent>
                            </TimelineItem>
                            <TimelineItem>
                                <TimelineSeparator>
                                    <TimelineConnector />
                                    <TimelineDot color="primary">
                                        <IconButton
                                            sx={{
                                                width: '50px',
                                                height: '50px',
                                                fontWeight: 700,
                                            }}
                                        >
                                            3
                                        </IconButton>
                                    </TimelineDot>
                                    <TimelineConnector />
                                </TimelineSeparator>
                                <TimelineContent sx={{ py: '12px', px: 2 }}>
                                    <Typography variant="h6" component="span">
                                        New Agent Signs Up
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ opacity: 0.5, lineHeight: 2 }}
                                    >
                                        When someone uses your referral code
                                        during signup, they&apos;re linked to
                                        you.
                                    </Typography>
                                </TimelineContent>
                            </TimelineItem>
                            <TimelineItem>
                                <TimelineSeparator>
                                    <TimelineConnector />
                                    <TimelineDot color="primary">
                                        <IconButton
                                            sx={{
                                                width: '50px',
                                                height: '50px',
                                                fontWeight: 700,
                                            }}
                                        >
                                            4
                                        </IconButton>
                                    </TimelineDot>
                                    <TimelineConnector />
                                </TimelineSeparator>
                                <TimelineContent sx={{ py: '12px', px: 2 }}>
                                    <Typography variant="h6" component="span">
                                        They Start Earning
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ opacity: 0.5, lineHeight: 2 }}
                                    >
                                        The new agent you referred starts making
                                        sales through the app.
                                    </Typography>
                                </TimelineContent>
                            </TimelineItem>
                            <TimelineItem>
                                <TimelineSeparator>
                                    <TimelineConnector
                                        sx={{ bgcolor: 'secondary.main' }}
                                    />
                                    <TimelineDot color="primary">
                                        <IconButton
                                            sx={{
                                                width: '50px',
                                                height: '50px',
                                                fontWeight: 700,
                                            }}
                                        >
                                            5
                                        </IconButton>
                                    </TimelineDot>
                                </TimelineSeparator>
                                <TimelineContent sx={{ py: '12px', px: 2 }}>
                                    <Typography variant="h6" component="span">
                                        You Earn a Commission
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ opacity: 0.5 }}
                                    >
                                        For every sale your referred agent
                                        makes, you automatically get a
                                        percentage of it.
                                    </Typography>
                                </TimelineContent>
                            </TimelineItem>
                        </Timeline>

                        <Card sx={{ py: 2.5, px: 2, borderRadius: 2 }}>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography
                                    sx={{
                                        fontWeight: 800,
                                        fontSize: 20,
                                        mb: 1,
                                    }}
                                >
                                    More Referrals, <br /> More Commissions!
                                </Typography>
                                <Box
                                    component="img"
                                    src="/assets/icons/bookmark_star.svg"
                                    alt="bookmark_star"
                                    width="36px"
                                    height="36px"
                                    marginTop="10px"
                                />
                            </Stack>
                            <Typography variant="body2" sx={{ opacity: 0.5 }}>
                                The more agents you refer who actively use the
                                app, the more commissions you&apos;ll earn over
                                time. There&apos;s no limit!
                            </Typography>
                        </Card>

                        <Box>
                            <Typography
                                sx={{
                                    color: theme.palette.info.light,
                                    my: 3,
                                    fontWeight: 700,
                                }}
                            >
                                VIEW FULL TERMS & CONDITIONS
                            </Typography>
                        </Box>
                    </Container>
                </Box>
                <ButtonContainer
                    sx={{ mt: 8 }}
                    onClick={() => setIsHowWorks(true)}
                >
                    <Button fullWidth>INVITE NEW AGENT</Button>
                </ButtonContainer>
            </Drawer>

            <Drawer
                anchor="right"
                open={isHowWorks}
                onClose={() => setIsHowWorks(false)}
                PaperProps={{
                    sx: {
                        width: '100%',
                        maxWidth: '520px',
                        background: theme.palette.background.default,
                    },
                }}
            >
                <Box sx={{ position: 'relative', height: '100Vh' }}>
                    <Header
                        options={{
                            text: {
                                title: 'Invite New Agent',
                            },

                            iconAction: {
                                primary: () => setIsHowWorks(false),
                            },
                        }}
                    />
                    <InviteAgentStyles>
                        <Box>
                            <FormProvider {...saveUserDataForm}>
                                <form onSubmit={handleFormSubmit}>
                                    <Box sx={{ p: 2 }}>
                                        <Stack gap={1}>
                                            <TextInput
                                                name="name"
                                                label="Name *"
                                                placeholder="Enter Full Name"
                                                alphabetsOnly
                                                maxLength={50}
                                                variant="light"
                                            />
                                            <PhoneInput
                                                label="Phone *"
                                                name="phone"
                                                placeholder="Enter Phone"
                                                variant="light"
                                                numericOnly
                                                maxLength={10}
                                            />
                                            <TextInput
                                                name="email"
                                                label="Email *"
                                                placeholder="Enter Email"
                                                maxLength={50}
                                                variant="light"
                                            />

                                            {/* <DropDown
                                                options={roleMasterData.map(
                                                    (roleItem) => ({
                                                        label: roleItem.roleName,
                                                        value: roleItem.rolecode,
                                                    })
                                                )}
                                                label="Role and Permissions"
                                                name="role"
                                                className="form-list-item-dropdown"
                                            /> */}
                                            {getRoleMasterData.isLoading ? (
                                                <Box>
                                                    <CircularProgress />
                                                </Box>
                                            ) : (
                                                <DropDown
                                                    // placeholder="Select Role"
                                                    options={roleMasterData.map(
                                                        (roleItem) => ({
                                                            label: roleItem.roleName,
                                                            value: roleItem.rolecode,
                                                        })
                                                    )}
                                                    label="Role and Permissions"
                                                    name="role"
                                                    className="form-list-item-dropdown"
                                                />
                                            )}

                                            <List>
                                                <ListItem className="form-list-item">
                                                    <ListItemIcon className="form-list-item-icon">
                                                        <Done />
                                                    </ListItemIcon>
                                                    <ListItemText
                                                        className="form-list-item-text"
                                                        primary="Sell pre-underwritten Insurance policies"
                                                    />
                                                </ListItem>
                                                <ListItem className="form-list-item">
                                                    <ListItemIcon className="form-list-item-icon">
                                                        <Done />
                                                    </ListItemIcon>
                                                    <ListItemText
                                                        className="form-list-item-text"
                                                        primary="Sell complex insurance policies via BQP"
                                                    />
                                                </ListItem>
                                                <ListItem className="form-list-item">
                                                    <ListItemIcon className="form-list-item-icon">
                                                        <Done />
                                                    </ListItemIcon>
                                                    <ListItemText
                                                        className="form-list-item-text"
                                                        primary="Onboard more agents"
                                                    />
                                                </ListItem>
                                                <ListItem className="form-list-item">
                                                    <ListItemIcon className="form-list-item-icon">
                                                        <Done />
                                                    </ListItemIcon>
                                                    <ListItemText
                                                        className="form-list-item-text"
                                                        primary="Another feature that could be decided later"
                                                    />
                                                </ListItem>
                                            </List>
                                        </Stack>
                                        <Card
                                            sx={{
                                                py: 2.5,
                                                px: 2,
                                                borderRadius: 2,
                                                backgroundColor:
                                                    theme.palette.common
                                                        .darkBlue,
                                                mt: 2,
                                            }}
                                        >
                                            <Outbox />
                                            <Typography>
                                                WealthRight will send an
                                                onboarding invitation link for
                                                this invite.
                                            </Typography>
                                            <Typography sx={{ my: 3 }}>
                                                Once they onboard and start
                                                sales you will start earning a
                                                commission.
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    textAlign: 'center',
                                                    fontWeight: 700,
                                                    color: theme.palette.info
                                                        .light,
                                                }}
                                                onClick={() =>
                                                    setIsAddCommentOpen(true)
                                                }
                                            >
                                                SEE HOW IT WORKS
                                            </Typography>
                                        </Card>
                                    </Box>
                                    <ButtonContainer>
                                        <Button fullWidth type="submit">
                                            SEND INVITATION
                                        </Button>
                                    </ButtonContainer>
                                </form>
                            </FormProvider>
                        </Box>
                    </InviteAgentStyles>
                </Box>
            </Drawer>

            <Drawer
                anchor="right"
                open={inviteSent}
                onClose={() => setInviteSent(false)}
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
                        height: '100Vh',
                    }}
                >
                    <Container>
                        <Box
                            sx={{
                                height: '100vh', // Full viewport height
                                display: 'flex', // Set Box as a flex container
                                justifyContent: 'center', // Center the Card horizontally
                                alignItems: 'center', // Center the Card vertically
                            }}
                        >
                            <Card
                                sx={{ py: 2.5, px: 2, borderRadius: 2, mt: 2 }}
                            >
                                <Box
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'flex-end',
                                    }}
                                >
                                    <IconButton
                                        onClick={() => setInviteSent(false)}
                                        sx={{ textAlign: 'right' }}
                                    >
                                        <Close />
                                    </IconButton>
                                </Box>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        padding: '25px',
                                        backgroundColor:
                                            theme.palette.success.light,
                                        width: '140px',
                                        height: '140px',
                                        margin: 'auto',
                                        borderRadius: '100%',
                                    }}
                                >
                                    <DomainVerification
                                        sx={{ width: '48px', height: '48px' }}
                                    />
                                </Box>

                                <Typography
                                    sx={{
                                        p: 3,
                                        textAlign: 'center',
                                    }}
                                    variant="h3"
                                >
                                    Invite sent!
                                </Typography>

                                <Typography
                                    sx={{
                                        textAlign: 'center',
                                    }}
                                    variant="h4"
                                >
                                    {saveUserDataForm.watch('name')} has been
                                    invited to WealthRight!
                                </Typography>

                                <Typography
                                    sx={{
                                        backgroundColor:
                                            theme.palette.common.darkBlue,
                                        p: 1.5,
                                        textAlign: 'center',
                                        mt: 2.5,
                                    }}
                                >
                                    Invite SMS has been sent to their mentioned
                                    phone number.
                                </Typography>
                            </Card>
                        </Box>
                    </Container>
                </Box>
            </Drawer>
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
        // marginTop: theme.spacing(3),
        marginBottom: theme.spacing(0.5),
    },
    '.promotion-card': {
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
    },
}))

const InviteAgentStyles = styled(Box)(({ theme }) => ({
    '.form-list-item': {
        padding: 0,
        alignItems: 'center',
        '& .form-list-item-icon': {
            minWidth: '32px',
            color: theme.palette.common.lightGreen,
        },
        '& .form-list-item-text span': {
            fontSize: '13px',
        },
    },
}))
