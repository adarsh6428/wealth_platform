import { AddReactionOutlined, Outbox, WestOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    DialogTitle,
    Divider,
    Drawer,
    IconButton,
    Stack,
    styled,
    Typography,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'

export const ReferEarn = () => {
    const navigate = useNavigate()
    const theme = useTheme()
    const [isAddCommentOpen, setIsAddCommentOpen] = useState(false)
    const [isHowWorks, setIsHowWorks] = useState(false)
    const [inviteSent, setInviteSent] = useState(false)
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
                                ₹0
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
                                0 Agents
                            </Typography>
                        </Box>
                    </Stack>

                    <Typography pt={1}>Deferred Overrides</Typography>

                    <Card sx={{ padding: 2, borderRadius: '10px', mt: 2 }}>
                        <Typography>
                            10 more active agents needed to open up commission
                            withdrawals.
                        </Typography>
                        <Divider
                            sx={{
                                mt: 1.5,
                                background: '#185A27',
                                p: 0.5,
                                borderRadius: 1,
                            }}
                        />
                    </Card>
                </Card>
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
                    <Button fullWidth onClick={() => setIsAddCommentOpen(true)}>
                        INVITE NEW AGENT
                    </Button>
                    <Typography
                        sx={{
                            pt: 2,
                            textAlign: 'center',
                            fontWeight: 700,
                            color: theme.palette.info.light,
                        }}
                        onClick={() => setIsHowWorks(true)}
                    >
                        SEE HOW IT WORKS
                    </Typography>
                </Card>
            </Container>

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
                        <IconButton onClick={() => setIsAddCommentOpen(false)}>
                            <WestOutlined />
                        </IconButton>
                        <Typography sx={{ fontWeight: 700 }}>
                            How It Works
                        </Typography>
                        <Box>.</Box>
                    </DialogTitle>
                    <Container>
                        <Stack flexDirection="row" gap={2} sx={{ py: 2.5 }}>
                            <Box
                                sx={{
                                    backgroundColor: theme.palette.primary.dark,
                                    width: '56px',
                                    height: '56px',
                                    borderRadius: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '24px',
                                }}
                            >
                                <Typography variant="h4">1</Typography>
                            </Box>

                            <Box>
                                <Typography variant="h6">
                                    Add New Note
                                </Typography>
                                <Typography variant="body2">
                                    Tell other potential agents about the
                                    app&apos;s benefits.
                                </Typography>
                            </Box>
                        </Stack>

                        <Stack flexDirection="row" gap={2} sx={{ py: 2.5 }}>
                            <Box
                                sx={{
                                    backgroundColor: theme.palette.primary.dark,
                                    width: '56px',
                                    height: '56px',
                                    borderRadius: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '24px',
                                }}
                            >
                                <Typography variant="h4">2</Typography>
                            </Box>

                            <Box>
                                <Typography variant="h6">
                                    Add New Note
                                </Typography>
                                <Typography variant="body2">
                                    Tell other potential agents about the
                                    app&apos;s benefits.
                                </Typography>
                            </Box>
                        </Stack>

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
                                    Invite agents and earn <br /> commissions
                                    from their sales.
                                </Typography>
                                <Box
                                    component="img"
                                    src="/assets/icons/bookmark_star.svg"
                                    alt="bookmark_star"
                                    width="21px"
                                    height="27px"
                                    marginTop="10px"
                                />
                            </Stack>
                            <Typography variant="body2">
                                Tell other potential agents about the app&apos;s
                                benefits.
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
                <ButtonContainer>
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
                        <IconButton onClick={() => setIsHowWorks(false)}>
                            <WestOutlined />
                        </IconButton>
                    </DialogTitle>

                    <Box sx={{ p: 3 }}>
                        {/* <FormProvider>
                            <form>
                                <TextInput
                                    name="name"
                                    label="Name *"
                                    placeholder="Enter Full Name"
                                    className="input-dark-bg"
                                    alphabetsOnly
                                    maxLength={50}
                                />
                                <PhoneInput
                                    label="Phone *"
                                    name="phone"
                                    placeholder="Enter Phone"
                                    className="input-dark-bg"
                                    variant="dark"
                                    numericOnly
                                    maxLength={10}
                                />
                                <TextInput
                                    name="email"
                                    label="Email *"
                                    placeholder="Enter Email"
                                    className="input-dark-bg"
                                    maxLength={50}
                                />
                            </form>
                        </FormProvider> */}

                        <Card
                            sx={{
                                py: 2.5,
                                px: 2,
                                borderRadius: 2,
                                backgroundColor: theme.palette.common.darkBlue,
                            }}
                        >
                            <Outbox />
                            <Typography>
                                WealthRight will send an onboarding invitation
                                link for this invite.
                            </Typography>
                            <Typography sx={{ my: 3 }}>
                                Once they onboard and start sales you will start
                                earning a commission.
                            </Typography>

                            <Typography
                                sx={{
                                    textAlign: 'center',
                                    fontWeight: 700,
                                    color: theme.palette.info.light,
                                }}
                                onClick={() => setIsHowWorks(true)}
                            >
                                SEE HOW IT WORKS
                            </Typography>
                        </Card>
                    </Box>
                </Box>
                <ButtonContainer>
                    <Button fullWidth onClick={() => setInviteSent(true)}>
                        SEND INVITATION
                    </Button>
                </ButtonContainer>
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
                        <IconButton onClick={() => setInviteSent(false)}>
                            <WestOutlined />
                        </IconButton>
                    </DialogTitle>

                    <Box sx={{ p: 3 }}>
                        <Card
                            sx={{
                                py: 2.5,
                                px: 2,
                                borderRadius: 2,
                                backgroundColor: theme.palette.common.darkBlue,
                            }}
                        >
                            <Outbox />
                            <Typography>
                                WealthRight will send an onboarding invitation
                                link for this invite.
                            </Typography>
                            <Typography sx={{ my: 3 }}>
                                Once they onboard and start sales you will start
                                earning a commission.
                            </Typography>

                            <Typography
                                sx={{
                                    textAlign: 'center',
                                    fontWeight: 700,
                                    color: theme.palette.info.light,
                                }}
                                onClick={() => setIsHowWorks(true)}
                            >
                                SEE HOW IT WORKS
                            </Typography>
                        </Card>
                    </Box>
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
