import {
    Close,
    EmailOutlined,
    PhoneOutlined,
    OpenInFull,
    Check,
} from '@mui/icons-material'
import {
    Box,
    Card,
    Chip,
    Divider,
    Drawer,
    Grid,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { HiringAgentData } from 'src/utilities'
import { StatusColors, chipStatusColors } from '.'

interface AgentDrawerProps {
    hiringUserDrawerOpen: boolean
    handleHiringUserDrawer: () => void
    agentDetails: HiringAgentData
}

export const AgentDrawer: React.FC<AgentDrawerProps> = ({
    hiringUserDrawerOpen,
    handleHiringUserDrawer,
    agentDetails,
}) => {
    const theme = useTheme()

    const timestamp = new Date(agentDetails?.createdon ?? new Date())
    const formattedDate = new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }).format(timestamp)

    return (
        <Drawer
            open={hiringUserDrawerOpen}
            onClose={handleHiringUserDrawer}
            anchor="right"
            PaperProps={{
                sx: {
                    background: theme.palette.common.black,
                    padding: '20px',
                    width: '100%',
                    maxWidth: '450px',
                },
            }}
            sx={{
                '& > .MuiBackdrop-root': {
                    background: 'none',
                },
            }}
        >
            <AgentDrawerStyles>
                <Stack className="header">
                    <Typography>More Details</Typography>
                    <IconButton onClick={handleHiringUserDrawer} type="button">
                        <Close />
                    </IconButton>
                </Stack>

                <Stack className="details">
                    <Typography>{`${agentDetails?.firstName} ${agentDetails?.lastName}`}</Typography>
                    <Chip
                        label={agentDetails?.stageName}
                        sx={{
                            background:
                                chipStatusColors[
                                    agentDetails?.stageName as keyof StatusColors
                                ] || null,
                        }}
                    />
                </Stack>

                <Stack gap={1}>
                    <Stack
                        flexDirection="row"
                        alignItems="center"
                        display="flex"
                        gap={2}
                        mt={1}
                    >
                        <IconButton disableRipple>
                            <PhoneOutlined className="blue-text" />
                        </IconButton>
                        <Typography>{agentDetails?.mobileNumber}</Typography>
                    </Stack>
                    <Divider />
                    <Stack
                        flexDirection="row"
                        alignItems="center"
                        display="flex"
                        gap={2}
                    >
                        <IconButton disableRipple>
                            <EmailOutlined className="blue-text" />
                        </IconButton>
                        <Typography>{agentDetails?.emailId}</Typography>
                    </Stack>
                </Stack>

                <Box>
                    <Typography className="description-que">
                        Why do they want to join WealthRight?
                    </Typography>
                    <Typography className="description-text">
                        {agentDetails?.description}
                    </Typography>

                    <Grid container spacing={2} sx={{ marginTop: 2 }}>
                        <Grid xs={6} item>
                            <Typography className="details-item">
                                Requested Role
                            </Typography>
                            <Typography className="details-text">
                                {agentDetails?.roleName}
                            </Typography>
                        </Grid>
                        <Grid xs={6} item>
                            <Typography className="details-item">
                                Source
                            </Typography>
                            <Typography className="details-text">
                                {agentDetails?.source}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Grid container spacing={2} sx={{ marginTop: 2 }}>
                        <Grid xs={6} item>
                            <Typography className="details-item">
                                Originated On
                            </Typography>
                            <Typography className="details-text">
                                {formattedDate}
                            </Typography>
                        </Grid>
                        <Grid xs={6} item>
                            <Typography className="details-item">
                                Form completed on
                            </Typography>
                            <Typography className="details-text">
                                {formattedDate}
                            </Typography>
                        </Grid>
                    </Grid>
                </Box>

                <Stack className="confidence-container">
                    <Typography>Confidence Score</Typography>
                    <Chip
                        label={agentDetails?.confidenceScore}
                        sx={{
                            background:
                                chipStatusColors[
                                    agentDetails?.stageName as keyof StatusColors
                                ] || null,
                        }}
                    />
                </Stack>

                <Box className="drayer-border">
                    <Typography className="description-que">
                        KYC Verified Data
                    </Typography>

                    <Grid container spacing={2} sx={{ marginTop: 2 }}>
                        <Grid xs={6} item>
                            <Typography className="details-item">
                                Date of Birth
                            </Typography>
                            <Typography className="dryer-text-md">
                                16th Aug, 1976
                            </Typography>
                        </Grid>
                        <Grid xs={6} item>
                            <Typography className="details-item">
                                Gender
                            </Typography>
                            <Typography className="dryer-text-md">
                                Male
                            </Typography>
                        </Grid>
                    </Grid>

                    <Box sx={{ marginTop: 2 }}>
                        <Typography className="details-item">
                            Address
                        </Typography>
                        <Typography className="dryer-text-md">
                            123, Mittal Tower, C Wing, 12th Floor Nariman Point,
                            Mumbai, Maharashtra 400 021.
                        </Typography>
                    </Box>
                </Box>

                <Card className="kyc-documents-card card-redius">
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Typography>KYC Documents (4)</Typography>
                        <OpenInFull className="check-color" />
                    </Stack>
                </Card>

                <Card className="kyc-documents-card card-redius">
                    <Stack flexDirection="row" justifyContent="space-between">
                        <Typography className="heading-drayer">
                            Overall Confidence Score
                        </Typography>
                        <Box>
                            <Typography className="heading-drayer">
                                81%
                            </Typography>
                        </Box>
                    </Stack>
                    <Stack flexDirection="row">
                        <Check className="check-color" />
                        <Typography className="text-sm-gray details-item">
                            Good credit score
                        </Typography>
                    </Stack>
                    <Stack flexDirection="row">
                        <Check className="check-color" />
                        <Typography className="text-sm-gray details-item">
                            5+ years of experience
                        </Typography>
                    </Stack>
                    <Stack flexDirection="row">
                        <Check className="check-color" />
                        <Typography className="text-sm-gray details-item">
                            Good credit score
                        </Typography>
                    </Stack>
                    <Box className="drayer-border">
                        <Stack
                            flexDirection="row"
                            justifyContent="space-between"
                            className="border-padding"
                        >
                            <Typography className="heading-drayer">
                                Psychometric Analysis Results
                            </Typography>
                            <OpenInFull className="check-color" />
                        </Stack>
                        <Box>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography className="heading-drayer text-alignment-drawer-head">
                                    Grit
                                </Typography>
                                <Box className="drawer-precent-btn-green">
                                    <Typography className="heading-drayer">
                                        93%
                                    </Typography>
                                </Box>
                            </Stack>
                            <Typography className="details-item drayer-analysis-results-border">
                                Persistent in overcoming challenges for sales
                                success.
                            </Typography>
                        </Box>

                        <Box>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography className="heading-drayer text-alignment-drawer-head">
                                    Extraversion
                                </Typography>
                                <Box className="drawer-precent-btn-green">
                                    <Typography className="heading-drayer">
                                        93%
                                    </Typography>
                                </Box>
                            </Stack>
                            <Typography className="details-item drayer-analysis-results-border">
                                Outgoing and sociable, fostering positive
                                connections.
                            </Typography>
                        </Box>

                        <Box>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography className="heading-drayer text-alignment-drawer-head">
                                    Persuasion
                                </Typography>
                                <Box className="drawer-precent-btn-green">
                                    <Typography className="heading-drayer">
                                        93%
                                    </Typography>
                                </Box>
                            </Stack>
                            <Typography className="details-item drayer-analysis-results-border">
                                Effective communicator, adept at conveying
                                product value.
                            </Typography>
                        </Box>

                        <Box>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                            >
                                <Typography className="heading-drayer text-alignment-drawer-head">
                                    Growth Mindset
                                </Typography>
                                <Box className="drawer-precent-btn-green">
                                    <Typography className="heading-drayer">
                                        91%
                                    </Typography>
                                </Box>
                            </Stack>
                            <Typography className="details-item">
                                Embraces learning and adapts for ongoing sales
                                improvement.
                            </Typography>
                        </Box>
                    </Box>
                </Card>
                <Box className="drawer-precent-btn-green margin-top-bottom">
                    <Typography className="btn-font">
                        APPROVE CANDIDATE
                    </Typography>
                </Box>
                <Box className="margin-top-bottom drawer-precent-btn-green btn-deny-candidate">
                    <Typography className="btn-font">DENY CANDIDATE</Typography>
                </Box>
            </AgentDrawerStyles>
        </Drawer>
    )
}

const AgentDrawerStyles = styled(Box)(({ theme }) => ({
    '.header': {
        display: 'flex',
        flexDirection: 'row',
        gap: theme.spacing(2),
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    '.details': {
        display: 'flex',
        flexDirection: 'row',
        gap: theme.spacing(2),
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: theme.spacing(1),
    },
    '.blue-text': {
        color: theme.palette.info.main,
    },
    '.description-que': {
        fontSize: '18px',
        fontWeight: '800',
        marginTop: theme.spacing(2),
    },
    '.description-text': {
        marginTop: theme.spacing(1),
        fontSize: '14px',
    },
    '.details-item': {
        fontSize: '14px',
        color: theme.palette.common.lightgrey,
        marginBottom: theme.spacing(0.5),
    },
    '.details-text': {
        fontSize: '14px',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        webkitLineClamp: 1,
        webkitBoxOrient: 'vertical',
    },
    '.confidence-container': {
        display: 'flex',
        flexDirection: 'row',
        gap: theme.spacing(2),
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: theme.spacing(2),
    },
    '.drayer-border': {
        borderTop: '1px solid #0A5F75',
        marginTop: theme.spacing(2),
    },
    '.kyc-documents-card': {
        padding: theme.spacing(1),
        marginTop: theme.spacing(2),
    },
    '.heading-drayer': {
        fontSize: '18px',
        fontWeight: '800',
    },
    '.check-color': {
        color: '#75FF93',
    },
    '.dryer-text-md': {
        fontSize: '16px',
        fontWidth: '700',
    },
    '.border-padding': {
        paddingTop: theme.spacing(1.5),
        paddingBottom: theme.spacing(1.5),
    },
    '.drawer-precent-btn-green': {
        background: '#268653',
        padding: '5px 10px',
        borderRadius: '74px',
        textAlign: 'center',
        '& .btn-font': {
            fontSize: '16px',
            fontWeight: '700',
        },
    },
    '.text-alignment-drawer-head': {
        fontSize: '20px',
        fontWidth: '800',
    },
    '.drayer-analysis-results-border': {
        borderBottom: '1px solid #0A5F75',
        paddingTop: theme.spacing(0.5),
        paddingBottom: theme.spacing(0.5),
    },
    '.text-sm-gray': {
        paddingLeft: theme.spacing(1),
    },
    '.margin-top-bottom': {
        marginTop: theme.spacing(1.5),
        marginBottom: theme.spacing(1.5),
    },
    '.btn-deny-candidate': {
        background: 'none',
        color: '#F15959',
    },
    '.card-redius': {
        borderRadius: '18px',
    },
}))
