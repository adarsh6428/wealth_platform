import { Close, EmailOutlined, PhoneOutlined } from '@mui/icons-material'
import {
    Box,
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
import { HiringAgentData } from 'src/utilities/types/hiringAgent.types'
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
                        <Grid xs={6} item>
                            <Typography className="details-item">
                                Originated On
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
}))
