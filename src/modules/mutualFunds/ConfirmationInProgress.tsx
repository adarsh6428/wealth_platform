import { MarkChatRead } from '@mui/icons-material'
import {
    LoadingButton,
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
    Container,
    Dialog,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer } from 'src/components'

export const ConfirmationInProgress = ({
    isDialogOpen,
}: {
    isDialogOpen: boolean
}) => {
    const navigate = useNavigate()
    const theme = useTheme()
    const { customerId } = useParams()
    return (
        <Dialog
            open={isDialogOpen}
            // onClose={() => setIsDialogOpen(false)}
            PaperProps={{
                style: {
                    padding: theme.spacing(3),
                    backgroundColor: 'background.default',
                },
            }}
            fullScreen
        >
            <Container>
                <Stack
                    height="100%"
                    alignItems="center"
                    justifyContent="center"
                    gap={10}
                >
                    <Stack gap={1} alignItems="center" justifyContent="center">
                        <Box
                            component="img"
                            src="/assets/icons/approval_delegation.svg"
                        />
                        <Typography variant="h4" component="h2">
                            Rhishab’s approval in progress..
                        </Typography>
                    </Stack>

                    <Card>
                        <Stack>
                            <Timeline
                                sx={{
                                    [`& .${timelineItemClasses.root}:before`]: {
                                        flex: 0,
                                        p: 0,
                                        paddingLeft: 1,
                                    },
                                }}
                            >
                                <TimelineItem>
                                    <TimelineSeparator>
                                        <TimelineDot>
                                            <MarkChatRead />
                                        </TimelineDot>
                                        <TimelineConnector />
                                    </TimelineSeparator>
                                    <TimelineContent sx={{ py: '12px', px: 2 }}>
                                        <Typography
                                            variant="h6"
                                            component="span"
                                            fontSize={18}
                                        >
                                            Confirmation link sent!
                                        </Typography>
                                        <Typography variant="body2">
                                            +91 95945 92521
                                        </Typography>
                                        <Button variant="text">
                                            RESEND LINK
                                        </Button>
                                    </TimelineContent>
                                </TimelineItem>
                                <TimelineItem>
                                    <TimelineSeparator>
                                        <TimelineConnector />
                                        <TimelineDot>
                                            <MarkChatRead />
                                        </TimelineDot>
                                    </TimelineSeparator>
                                    <TimelineContent sx={{ py: '12px', px: 2 }}>
                                        <Typography
                                            variant="h6"
                                            component="span"
                                            fontSize={18}
                                        >
                                            Awaiting approval...
                                        </Typography>
                                        <Typography variant="body2">
                                            Pause SIP HDFC Defence Mutual Fund
                                            Direct Growth
                                        </Typography>
                                    </TimelineContent>
                                </TimelineItem>
                            </Timeline>
                        </Stack>
                    </Card>
                </Stack>
                <ButtonContainer>
                    <LoadingButton
                        variant="outlined"
                        key="sendAuthLink"
                        // loading={postToCart.isLoading}
                        onClick={() =>
                            navigate(`/mutual-funds/holdings/${customerId}`)
                        }
                        fullWidth
                        sx={{
                            color: 'common.white',
                            borderColor: 'common.white',
                        }}
                    >
                        BACK TO LISTING
                    </LoadingButton>
                </ButtonContainer>
            </Container>
        </Dialog>
    )
}
