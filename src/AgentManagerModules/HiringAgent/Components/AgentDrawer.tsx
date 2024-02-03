import {
    ArrowForward,
    Check,
    Close,
    EmailOutlined,
    PhoneOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    Divider,
    Drawer,
    Grid,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { useUpdateAgent } from 'src/AgentManagerModules'
import { PerformanceProgress } from 'src/components'
import { useAgentBoardingContext, useAgentManagerContext } from 'src/providers'
import {
    StatusColors,
    chipStatusColors,
    useSendOnboarding,
    useUserQuestionAnswers,
} from '..'
import { useAgentDetails } from '../../hooks/useAgentDetails'

interface AgentDrawerProps {
    hiringUserDrawerOpen: boolean
    handleHiringUserDrawer: () => void
    agentDetailsId: string
    fetchGetAgentMasterData: () => void
}

export const AgentDrawer: React.FC<AgentDrawerProps> = ({
    hiringUserDrawerOpen,
    handleHiringUserDrawer,
    agentDetailsId,
    fetchGetAgentMasterData,
}) => {
    const theme = useTheme()
    const { agentManagerDetailAPI } = useAgentManagerContext()
    const { agentDetailAPI } = useAgentBoardingContext()
    const { sendOnboardingMutation } = useSendOnboarding()
    const { updateAgentDetail } = useUpdateAgent()

    const { setSearchText, getAgentDetails } = useAgentDetails()

    const { questionAnswerData, getUserQuestionAnswers } =
        useUserQuestionAnswers()

    useEffect(() => {
        setSearchText(agentDetailsId)
    }, [agentDetailsId, setSearchText])

    const formatDate = (date: string) => {
        const dbdate = new Intl.DateTimeFormat('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        }).format(new Date(date ?? new Date()))
        return dbdate
    }

    const handleSendonboarding = () => {
        sendOnboardingMutation.mutate({
            userid: agentDetailAPI?.userId ?? '',
            statuscode: 'ONBD',
        })

        updateAgentDetail.mutate(
            {
                userId: agentDetailAPI?.userId ?? '',
                loggedUserID: agentManagerDetailAPI?.userid ?? '',
                stagecode: 'ONBD',
            },
            {
                onSuccess: () => {
                    fetchGetAgentMasterData()
                    getAgentDetails.refetch()
                },
            }
        )
    }

    const handleDenyOnboarding = () => {
        updateAgentDetail.mutate(
            {
                userId: agentDetailAPI?.userId ?? '',
                loggedUserID: agentManagerDetailAPI?.userid ?? '',
                stagecode: 'AREJ',
            },
            {
                onSuccess: () => {
                    fetchGetAgentMasterData()
                    getAgentDetails.refetch()
                },
            }
        )
    }

    const handleApproveAgent = () => {
        updateAgentDetail.mutate(
            {
                userId: agentDetailAPI?.userId ?? '',
                loggedUserID: agentManagerDetailAPI?.userid ?? '',
                stagecode: 'APPD',
            },
            {
                onSuccess: () => {
                    fetchGetAgentMasterData()
                    getAgentDetails.refetch()
                },
            }
        )
    }

    const [open, setOpen] = useState(false)

    const handleClickOpen = () => {
        getUserQuestionAnswers.mutate(agentDetailsId)
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
    }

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
                    <Typography>{`${agentDetailAPI?.firstName} ${agentDetailAPI?.lastName}`}</Typography>
                    <Chip
                        label={agentDetailAPI?.stageName}
                        sx={{
                            background:
                                chipStatusColors[
                                    agentDetailAPI?.stageName as keyof StatusColors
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
                        <Typography>{agentDetailAPI?.mobileNumber}</Typography>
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
                        <Typography>{agentDetailAPI?.emailId}</Typography>
                    </Stack>
                </Stack>

                <Box>
                    <Typography className="description-que">
                        Why do they want to join WealthRight?
                    </Typography>
                    <Typography className="description-text">
                        {agentDetailAPI?.description}
                    </Typography>

                    <Grid container spacing={2} sx={{ marginTop: 2 }}>
                        <Grid xs={6} item>
                            <Typography className="details-item">
                                Requested Role
                            </Typography>
                            <Typography className="details-text">
                                {agentDetailAPI?.roleName}
                            </Typography>
                        </Grid>
                        <Grid xs={6} item>
                            <Typography className="details-item">
                                Source
                            </Typography>
                            <Typography className="details-text">
                                {agentDetailAPI?.source}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Grid container spacing={2} sx={{ marginTop: 2 }}>
                        <Grid xs={6} item>
                            <Typography className="details-item">
                                Originated On
                            </Typography>
                            <Typography className="details-text">
                                {formatDate(
                                    agentDetailAPI?.createdon ??
                                        new Date().toString()
                                )}
                            </Typography>
                        </Grid>
                    </Grid>
                </Box>

                {(agentDetailAPI?.stagecode === 'APED' ||
                    agentDetailAPI?.stagecode === 'TRCE' ||
                    agentDetailAPI?.stagecode === 'STCO') && (
                    <Box>
                        <Box className="drayer-border">
                            <Typography className="description-que">
                                KYC Verified Data
                            </Typography>

                            <Grid container spacing={2} sx={{ marginTop: 0.5 }}>
                                <Grid xs={6} item>
                                    <Typography className="details-item">
                                        Date of Birth
                                    </Typography>
                                    <Typography className="dryer-text-md">
                                        {agentDetailAPI?.dob &&
                                            formatDate(agentDetailAPI?.dob)}
                                    </Typography>
                                </Grid>
                                <Grid xs={6} item>
                                    <Typography className="details-item">
                                        Gender
                                    </Typography>
                                    <Typography className="dryer-text-md">
                                        {agentDetailAPI?.gender}
                                    </Typography>
                                </Grid>
                            </Grid>

                            {agentDetailAPI?.userAddresses[0] && (
                                <Box sx={{ marginTop: 2 }}>
                                    <Typography className="details-item">
                                        Address
                                    </Typography>
                                    <Typography className="dryer-text-md">
                                        {`${agentDetailAPI?.userAddresses[0].addressline1}, ${agentDetailAPI?.userAddresses[1].addressline2}, ${agentDetailAPI?.userAddresses[0].addressline3}, ${agentDetailAPI?.userAddresses[0].addressline4}, ${agentDetailAPI?.userAddresses[0].addressline5}, ${agentDetailAPI?.userAddresses[0].cityname}, ${agentDetailAPI?.userAddresses[0].statename}, ${agentDetailAPI.userAddresses[0].pincode}`}
                                    </Typography>
                                </Box>
                            )}
                        </Box>

                        <Card className="kyc-documents-card card-redius">
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Typography>
                                    KYC Documents (
                                    {agentDetailAPI?.userDocs.length})
                                </Typography>
                                <ArrowForward className="arrow-btn" />
                            </Stack>
                        </Card>

                        <Card className="kyc-documents-card card-redius">
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Typography>Bank Account Details</Typography>
                                <ArrowForward className="arrow-btn" />
                            </Stack>
                        </Card>

                        <Card className="kyc-documents-card card-redius">
                            <Stack className="kyc-quiz-info-contianer">
                                <Box>
                                    <Typography className="heading-drayer">
                                        Overall Confidence Score
                                    </Typography>
                                    <Stack flexDirection="row">
                                        <Check className="check-color" />
                                        <Typography className="text-sm-gray details-item">
                                            Good credit score
                                        </Typography>
                                    </Stack>
                                    <Stack flexDirection="row">
                                        <Check className="check-color" />
                                        <Typography className="text-sm-gray details-item">
                                            KYC Completed
                                        </Typography>
                                    </Stack>
                                    <Stack flexDirection="row">
                                        <Check className="check-color" />
                                        <Typography className="text-sm-gray details-item">
                                            Documents Submitted
                                        </Typography>
                                    </Stack>
                                </Box>
                                <Box>
                                    <PerformanceProgress
                                        progressValue={Number(
                                            agentDetailAPI?.confidenceScore
                                        )}
                                        maxValue={100}
                                        size={80}
                                        background={theme.palette.primary.dark}
                                        showPercentage
                                    />
                                </Box>
                            </Stack>

                            <Divider className="divider" />

                            <Typography className="heading-drayer">
                                Psychometric Analysis Results
                            </Typography>

                            <Stack
                                className="kyc-quiz-info-contianer"
                                sx={{ mt: 2 }}
                            >
                                <Box>
                                    <Typography className="heading-drayer text-alignment-drawer-head">
                                        Grit
                                    </Typography>
                                    <Typography className="details-item">
                                        Persistent in overcoming challenges for
                                        sales success.
                                    </Typography>
                                </Box>
                                <Box>
                                    <PerformanceProgress
                                        progressValue={35}
                                        maxValue={100}
                                        size={80}
                                        showPercentage
                                        background={theme.palette.primary.dark}
                                    />
                                </Box>
                            </Stack>

                            <Divider className="divider" />

                            <Stack className="kyc-quiz-info-contianer">
                                <Box>
                                    <Typography className="heading-drayer text-alignment-drawer-head">
                                        Extraversion
                                    </Typography>
                                    <Typography className="details-item">
                                        Outgoing and sociable, fostering
                                        positive connections.
                                    </Typography>
                                </Box>
                                <Box>
                                    <PerformanceProgress
                                        progressValue={35}
                                        maxValue={100}
                                        size={80}
                                        showPercentage
                                        background={theme.palette.primary.dark}
                                    />
                                </Box>
                            </Stack>

                            <Divider className="divider" />

                            <Stack className="kyc-quiz-info-contianer">
                                <Box>
                                    <Typography className="heading-drayer text-alignment-drawer-head">
                                        Persuasion
                                    </Typography>
                                    <Typography className="details-item">
                                        Effective communicator, adept at
                                        conveying product value.
                                    </Typography>
                                </Box>
                                <Box>
                                    <PerformanceProgress
                                        progressValue={35}
                                        maxValue={100}
                                        size={80}
                                        showPercentage
                                        background={theme.palette.primary.dark}
                                    />
                                </Box>
                            </Stack>

                            <Divider className="divider" />

                            <Stack className="kyc-quiz-info-contianer">
                                <Box>
                                    <Typography className="heading-drayer text-alignment-drawer-head">
                                        Growth Mindset
                                    </Typography>
                                    <Typography className="details-item">
                                        Embraces learning and adapts for ongoing
                                        sales improvement.s
                                    </Typography>
                                </Box>
                                <Box>
                                    <PerformanceProgress
                                        progressValue={35}
                                        maxValue={100}
                                        size={80}
                                        showPercentage
                                        background={theme.palette.primary.dark}
                                    />
                                </Box>
                            </Stack>

                            <Divider className="divider" />

                            <Stack
                                className="kyc-quiz-info-contianer"
                                onClick={handleClickOpen}
                            >
                                <Typography className="arrow-btn">
                                    VIEW TEST ANSWERS
                                </Typography>
                                <Box className="arrow-btn">
                                    <ArrowForward />
                                </Box>
                            </Stack>
                        </Card>
                    </Box>
                )}

                {agentDetailAPI?.stagecode === 'APED' && (
                    <>
                        <Box
                            className="drawer-precent-btn-green margin-top-bottom"
                            sx={{ mt: 2 }}
                        >
                            <Typography
                                className="btn-font"
                                onClick={handleApproveAgent}
                            >
                                APPROVE CANDIDATE
                            </Typography>
                        </Box>
                        <Box className="margin-top-bottom drawer-precent-btn-green btn-deny-candidate">
                            <Typography
                                className="btn-font"
                                onClick={handleDenyOnboarding}
                            >
                                DENY CANDIDATE
                            </Typography>
                        </Box>
                    </>
                )}

                {agentDetailAPI?.stagecode === 'NEW' && (
                    <Stack className="onboarding-link-marginTop">
                        <Button
                            className="btn-font onboarding-link"
                            onClick={handleSendonboarding}
                        >
                            SEND ONBOARDING LINK
                        </Button>
                        <Button
                            variant="text"
                            color="error"
                            className="btn-font"
                            onClick={handleDenyOnboarding}
                        >
                            DENY
                        </Button>
                    </Stack>
                )}

                <BootstrapDialog
                    onClose={handleClose}
                    aria-labelledby="customized-dialog-title"
                    open={open}
                >
                    <DialogTitle
                        sx={{ m: 0, p: 2 }}
                        id="customized-dialog-title"
                    >
                        Psychometric Analysis - Test Answers
                    </DialogTitle>
                    <IconButton
                        aria-label="close"
                        onClick={handleClose}
                        sx={{
                            position: 'absolute',
                            right: 8,
                            top: 8,
                            color: (theme) => theme.palette.grey[500],
                        }}
                    >
                        <Close />
                    </IconButton>
                    <DialogContent
                        sx={{
                            minWidth: '600px',
                            paddingTop: '0 !important',
                            paddingBottom: '0 !important',
                        }}
                    >
                        {getUserQuestionAnswers.isLoading ? (
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    my: 4,
                                }}
                            >
                                <CircularProgress
                                    sx={{ color: theme.palette.common.white }}
                                />
                            </Box>
                        ) : (
                            questionAnswerData.map((question, index) => (
                                <Box
                                    key={question.questionID}
                                    sx={{
                                        borderBottom:
                                            index ===
                                            questionAnswerData.length - 1
                                                ? '0 !important'
                                                : '1px solid #f3f3f3',
                                    }}
                                    className="border-bottom-inModal"
                                >
                                    <Typography>
                                        {question.questionDesc}
                                    </Typography>
                                    <Typography className="heading-drayer">
                                        {question.answers.map(
                                            (answers) =>
                                                answers.istrue === 1 &&
                                                answers.answer
                                        )}
                                    </Typography>
                                </Box>
                            ))
                        )}
                    </DialogContent>
                </BootstrapDialog>
            </AgentDrawerStyles>
        </Drawer>
    )
}
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
        padding: theme.spacing(1),
    },
    '.border-bottom-inModal': {
        borderBottom: '1px solid #F3F3F3',
        padding: '12px 0',
    },
    '.heading-drayer': {
        fontSize: '18px',
        fontWeight: '800',
    },
}))

const AgentDrawerStyles = styled(Box)(({ theme }) => ({
    height: '100%',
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
    '.divider': {
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
        color: '#F3F3F3',
        opacity: '0.5',
    },
    '.drayer-border': {
        borderTop: '1px solid #0A5F75',
        marginTop: theme.spacing(2),
    },
    '.kyc-documents-card': {
        padding: theme.spacing(2),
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
        color: theme.palette.common.white,
    },
    '.margin-top-bottom': {
        marginTop: theme.spacing(0.5),
        marginBottom: theme.spacing(0.5),
    },
    '.btn-deny-candidate': {
        background: 'none',
        color: '#F15959',
    },
    '.card-redius': {
        borderRadius: theme.spacing(2.5),
    },
    '.onboarding-link-marginTop': {
        position: 'absolute',
        width: '100%',
        left: 0,
        padding: theme.spacing(2),
        bottom: 0,
    },
    '.arrow-btn': {
        color: '#1CC7F4',
        fontSize: '16px',
        fontWeight: '700',
    },
    '.kyc-quiz-info-contianer': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
    },
}))
