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
    Card,
    Container,
    Dialog,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { ButtonContainer } from 'src/components'
import { useCustomerContext, useMutualFundsContext } from 'src/providers'
import { SystematicPlanHolding } from 'src/utilities'

export const ConfirmationInProgress = ({
    isDialogOpen,
    plan,
    ordertype,
    onclose,
    setShowConfirminProgressDialog,
}: {
    isDialogOpen: boolean
    plan: SystematicPlanHolding
    ordertype: string
    onclose: () => void
    setShowConfirminProgressDialog: React.Dispatch<
        React.SetStateAction<boolean>
    >
}) => {
    const theme = useTheme()
    const { customerData } = useCustomerContext()
    const { sendAuthLink } = useMutualFundsContext()

    return (
        <Dialog
            open={isDialogOpen}
            // onClose={onclose}
            PaperProps={{
                style: {
                    padding: theme.spacing(2),
                    backgroundColor: theme.palette.common.black,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                },
            }}
            fullScreen
        >
            <Container>
                <Stack alignItems="center" justifyContent="center" gap={5}>
                    <Stack gap={2} alignItems="center" justifyContent="center">
                        <Box
                            component="img"
                            src="/assets/icons/approval_delegation.svg"
                            width={48}
                            height={40}
                        />
                        <Typography
                            variant="h4"
                            component="h2"
                            textAlign="center"
                        >
                            {customerData?.fullName.split(' ')[0]}’s approval in
                            progress..
                        </Typography>
                    </Stack>

                    <Card sx={{ borderRadius: 3 }}>
                        <Stack>
                            <Timeline
                                sx={{
                                    padding: theme.spacing(0, 1.5),
                                    [`& .${timelineItemClasses.root}:before`]: {
                                        flex: 0,
                                        p: 0,
                                        paddingLeft: 1,
                                    },
                                }}
                            >
                                <TimelineItem>
                                    <TimelineSeparator sx={{ pt: 2 }}>
                                        <TimelineDot
                                            sx={{
                                                backgroundColor:
                                                    'common.lightGreen',
                                                padding: 2,
                                            }}
                                        >
                                            <MarkChatRead color="secondary" />
                                        </TimelineDot>
                                        <TimelineConnector />
                                    </TimelineSeparator>
                                    <TimelineContent sx={{ py: '20px', px: 2 }}>
                                        <Typography
                                            variant="h6"
                                            fontSize={18}
                                            mb={1}
                                        >
                                            Confirmation link sent!
                                        </Typography>
                                        <Typography variant="body2" mb={0.5}>
                                            +91 {customerData?.mobileNo}
                                        </Typography>
                                        <LoadingButton
                                            variant="text"
                                            onClick={sendAuthLink}
                                        >
                                            RESEND LINK
                                        </LoadingButton>
                                    </TimelineContent>
                                </TimelineItem>
                                <TimelineItem>
                                    <TimelineSeparator sx={{ pb: 2 }}>
                                        <TimelineConnector />
                                        <TimelineDot
                                            sx={{
                                                backgroundColor: 'common.white',
                                                padding: 2,
                                            }}
                                        >
                                            <Box
                                                component="img"
                                                src="/assets/icons/other_admission.svg"
                                                color="info"
                                                width="24px"
                                                height="24px"
                                            />
                                        </TimelineDot>
                                    </TimelineSeparator>
                                    <TimelineContent sx={{ py: '20px', px: 2 }}>
                                        <Typography
                                            variant="h6"
                                            fontSize={18}
                                            mb={1}
                                        >
                                            Awaiting approval...
                                        </Typography>
                                        <Typography variant="body2">
                                            {ordertype} {plan.trtype} &lt;
                                            {plan.fromschemename}&gt;
                                        </Typography>
                                    </TimelineContent>
                                </TimelineItem>
                            </Timeline>
                        </Stack>
                    </Card>
                </Stack>
                <ButtonContainer
                    sx={{
                        position: 'fixed',
                        bottom: 0,
                        left: 0,
                        right: 0,
                    }}
                >
                    <LoadingButton
                        variant="outlined"
                        key="sendAuthLink"
                        // loading={postToCart.isLoading}
                        onClick={() => {
                            setShowConfirminProgressDialog(false)
                            onclose()
                        }}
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
