import {
    ArrowBack,
    ArrowForward,
    Check,
    Close,
    EmailOutlined,
    OpenInFullOutlined,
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
import { format } from 'date-fns'
import { Fragment } from 'react'
import { PerformanceProgress } from 'src/components'
import {
    IAgentDrawerProps,
    IAgentStatusColors,
    documentName,
    maskPhoneNumber,
} from 'src/utilities'
import { AgentQuestionAnswers, chipStatusColors } from '.'
import { useAgentDrawerFunction } from '..'

export const AgentDrawer: React.FC<IAgentDrawerProps> = ({
    hiringUserDrawerOpen,
    handleHiringUserDrawer,
    agentDetailsId,
    isKycDetailsOpen,
    handleisKycDetailsOpen,
    isBankDetailsOpen,
    handleIsBankDetailsOpen,
}) => {
    const theme = useTheme()

    const {
        agentDetailAPI,
        handleApproveAgent,
        handleDenyOnboarding,
        handleSendonboarding,
        handleClickOpen,
        handleClose,
        getUserQuestionAnswers,
        questionAnswerData,
        open,
        showDocDialog,
        openDocUserId,
        handleKycDocDialog,
        showKycDocDialog,
        circularProgressColors,
        fullAddress,
        getAgentDetails,
    } = useAgentDrawerFunction({
        agentDetailsId,
    })

    const showKYCContent =
        agentDetailAPI?.stagecode === 'APPD' ||
        agentDetailAPI?.stagecode === 'APED' ||
        agentDetailAPI?.stagecode === 'TRCE' ||
        agentDetailAPI?.stagecode === 'STCO'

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
                    maxWidth: '36rem',
                },
            }}
            sx={{
                '& > .MuiBackdrop-root': {
                    background: 'none',
                },
            }}
        >
            {getAgentDetails.isFetching ? (
                <Stack
                    alignItems="center"
                    justifyContent="center"
                    height="100%"
                >
                    <CircularProgress color="secondary" />
                </Stack>
            ) : (
                <AgentDrawerStyles>
                    {isKycDetailsOpen && (
                        <>
                            <Stack className="header">
                                <Stack flexDirection="row" alignItems="center">
                                    <IconButton
                                        onClick={handleisKycDetailsOpen}
                                        type="button"
                                    >
                                        <ArrowBack />
                                    </IconButton>
                                    <Typography variant="body1">
                                        KYC Documents
                                    </Typography>
                                </Stack>
                                <IconButton
                                    onClick={handleHiringUserDrawer}
                                    type="button"
                                >
                                    <Close />
                                </IconButton>
                            </Stack>
                            <Stack sx={{ my: 2, gap: 2 }}>
                                {agentDetailAPI?.userDocs.map((docs) => (
                                    <Box
                                        className="drawer-docs"
                                        key={docs.userDocId}
                                    >
                                        <Box
                                            key={docs.userDocId}
                                            component="img"
                                            alt={documentName[docs.shortname]}
                                            src={docs.docpath}
                                            sx={{
                                                maxHeight: '300px',
                                                maxWidth: '60%',
                                                objectFit: 'contain',
                                            }}
                                        />
                                        <Typography variant="body2">
                                            {documentName[docs.shortname]}
                                        </Typography>
                                        <IconButton
                                            sx={{
                                                position: 'absolute',
                                                right: theme.spacing(1),
                                                top: theme.spacing(1),
                                            }}
                                            onClick={() =>
                                                showKycDocDialog(docs.userDocId)
                                            }
                                        >
                                            <OpenInFullOutlined
                                                color="info"
                                                fontSize="small"
                                            />
                                        </IconButton>
                                    </Box>
                                ))}
                            </Stack>

                            <Dialog
                                open={showDocDialog}
                                onClose={handleKycDocDialog}
                            >
                                <DialogTitle>
                                    <Stack
                                        flexDirection="row"
                                        alignItems="center"
                                        justifyContent="space-between"
                                        gap={2}
                                    >
                                        {agentDetailAPI?.userDocs.map(
                                            (doc) =>
                                                doc.userDocId ===
                                                    openDocUserId && (
                                                    <Typography
                                                        variant="body2"
                                                        key={doc.userDocId}
                                                    >
                                                        {
                                                            documentName[
                                                                doc.shortname
                                                            ]
                                                        }
                                                    </Typography>
                                                )
                                        )}
                                        <IconButton
                                            onClick={handleKycDocDialog}
                                            disableRipple
                                        >
                                            <Close />
                                        </IconButton>
                                    </Stack>
                                </DialogTitle>
                                <DialogContent>
                                    {agentDetailAPI?.userDocs.map(
                                        (doc) =>
                                            doc.userDocId === openDocUserId && (
                                                <Box
                                                    key={doc.userDocId}
                                                    component="img"
                                                    alt="Doc"
                                                    maxWidth="100%"
                                                    maxHeight="500px"
                                                    src={doc.docpath}
                                                />
                                            )
                                    )}
                                </DialogContent>
                            </Dialog>
                        </>
                    )}

                    {isBankDetailsOpen && (
                        <>
                            <Stack className="header">
                                <Stack flexDirection="row" alignItems="center">
                                    <IconButton
                                        onClick={handleIsBankDetailsOpen}
                                        type="button"
                                    >
                                        <ArrowBack />
                                    </IconButton>
                                    <Typography variant="body1">
                                        Bank Account Details
                                    </Typography>
                                </Stack>
                                <IconButton
                                    onClick={handleHiringUserDrawer}
                                    type="button"
                                >
                                    <Close />
                                </IconButton>
                            </Stack>
                            <Stack sx={{ my: 2, gap: 2 }}>
                                {agentDetailAPI?.userBankdetails.map(
                                    (bank, index) => (
                                        <Fragment key={bank.bankdetailsId}>
                                            <Box>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ mt: 1 }}
                                                >
                                                    {`Name at bank: ${bank.accHoldername}`}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ mt: 1 }}
                                                >
                                                    {`Bank Name: ${bank.bankname}`}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ mt: 1 }}
                                                >
                                                    {`A/C: ${maskPhoneNumber(
                                                        bank.bankaccountno
                                                    )}`}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ mt: 1 }}
                                                >
                                                    {`IFSC: ${bank.ifscCode}`}
                                                </Typography>
                                            </Box>

                                            {index !==
                                                agentDetailAPI?.userBankdetails
                                                    .length && <Divider />}
                                        </Fragment>
                                    )
                                )}
                            </Stack>
                        </>
                    )}

                    {!isKycDetailsOpen && !isBankDetailsOpen && (
                        <>
                            <Stack className="header">
                                <Typography variant="h6">
                                    More Details
                                </Typography>
                                <IconButton
                                    onClick={handleHiringUserDrawer}
                                    type="button"
                                >
                                    <Close />
                                </IconButton>
                            </Stack>

                            <Stack className="details">
                                <Typography variant="body1">{`${agentDetailAPI?.firstName} ${agentDetailAPI?.lastName}`}</Typography>
                                <Chip
                                    label={agentDetailAPI?.stageName}
                                    sx={{
                                        background:
                                            chipStatusColors[
                                                agentDetailAPI?.stageName as keyof IAgentStatusColors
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
                                    <Typography variant="body1">
                                        {agentDetailAPI?.mobileNumber}
                                    </Typography>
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
                                    <Typography variant="body1">
                                        {agentDetailAPI?.emailId}
                                    </Typography>
                                </Stack>
                            </Stack>

                            <Box>
                                <Typography variant="h5" sx={{ mt: 2 }}>
                                    Why do they want to join WealthRight?
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 1 }}>
                                    {agentDetailAPI?.description ??
                                        'Joining Wealth-Right is an exciting prospect for agents like me. The company offers a collaborative and growth-focused environment where I can leverage cutting-edge tools and resources to provide top-notch financial guidance.'}
                                </Typography>

                                <Grid
                                    container
                                    spacing={2}
                                    sx={{ marginTop: 2 }}
                                >
                                    <Grid xs={6} item>
                                        <Typography
                                            variant="body2"
                                            className="details-item"
                                        >
                                            Requested Role
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            className="details-text"
                                        >
                                            {agentDetailAPI?.roleName ?? '-'}
                                        </Typography>
                                    </Grid>
                                    <Grid xs={6} item>
                                        <Typography
                                            variant="body2"
                                            className="details-item"
                                        >
                                            Source
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            className="details-text"
                                        >
                                            {agentDetailAPI?.source ??
                                                'Website'}
                                        </Typography>
                                    </Grid>
                                </Grid>

                                <Grid
                                    container
                                    spacing={2}
                                    sx={{ marginTop: 2 }}
                                >
                                    <Grid xs={6} item>
                                        <Typography
                                            variant="body2"
                                            className="details-item"
                                        >
                                            Originated On
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            className="details-text"
                                        >
                                            {format(
                                                new Date(
                                                    agentDetailAPI?.createdon ??
                                                        new Date().toString()
                                                ),
                                                'do MMM, yyyy'
                                            )}
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </Box>

                            {showKYCContent && (
                                <Box>
                                    <Box className="drayer-border">
                                        <Typography variant="h5" sx={{ mt: 2 }}>
                                            KYC Verified Data
                                        </Typography>
                                        <Stack gap={1} mt={2}>
                                            <Stack
                                                flexDirection="row"
                                                alignItems="center"
                                                gap={0.5}
                                            >
                                                {agentDetailAPI.isnamematchwithkyc ? (
                                                    <Check className="check-color" />
                                                ) : (
                                                    <Close className="red-icon" />
                                                )}
                                                <Typography variant="body2">
                                                    Name Matched with KYC
                                                </Typography>
                                            </Stack>
                                            <Stack
                                                flexDirection="row"
                                                alignItems="center"
                                                gap={0.5}
                                            >
                                                {agentDetailAPI.ismobilematchwithkyc ? (
                                                    <Check className="check-color" />
                                                ) : (
                                                    <Close className="red-icon" />
                                                )}
                                                <Typography variant="body2">
                                                    Mobile Matched with KYC
                                                </Typography>
                                            </Stack>
                                        </Stack>

                                        <Grid
                                            container
                                            spacing={2}
                                            sx={{ marginTop: 0.5 }}
                                        >
                                            <Grid xs={6} item>
                                                <Typography
                                                    variant="body2"
                                                    className="details-item"
                                                >
                                                    Date of Birth
                                                </Typography>
                                                <Typography variant="h6">
                                                    {agentDetailAPI?.dob
                                                        ? format(
                                                              new Date(
                                                                  agentDetailAPI?.dob
                                                              ),
                                                              'do MMM, yyyy'
                                                          )
                                                        : '-'}
                                                </Typography>
                                            </Grid>
                                            <Grid xs={6} item>
                                                <Typography
                                                    variant="body2"
                                                    className="details-item"
                                                >
                                                    Gender
                                                </Typography>
                                                <Typography variant="h6">
                                                    {agentDetailAPI?.gender ||
                                                        '-'}
                                                </Typography>
                                            </Grid>
                                        </Grid>

                                        {agentDetailAPI?.userAddresses[0] && (
                                            <Box sx={{ marginTop: 2 }}>
                                                <Typography
                                                    variant="body2"
                                                    className="details-item"
                                                >
                                                    Address
                                                </Typography>
                                                <Typography variant="h6">
                                                    {fullAddress}
                                                </Typography>
                                            </Box>
                                        )}
                                    </Box>

                                    <Button
                                        disableRipple
                                        fullWidth
                                        variant="text"
                                        onClick={handleisKycDetailsOpen}
                                        className="kyc-documents-card card-redius"
                                    >
                                        <Stack
                                            flexDirection="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            width="100%"
                                            color="White"
                                        >
                                            <Typography variant="body1">
                                                KYC Documents (
                                                {
                                                    agentDetailAPI?.userDocs
                                                        .length
                                                }
                                                )
                                            </Typography>
                                            <ArrowForward className="arrow-btn" />
                                        </Stack>
                                    </Button>

                                    <Button
                                        disableRipple
                                        fullWidth
                                        variant="text"
                                        onClick={handleIsBankDetailsOpen}
                                        className="kyc-documents-card card-redius"
                                    >
                                        <Stack
                                            flexDirection="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            width="100%"
                                            color="White"
                                        >
                                            <Typography variant="body1">
                                                Bank Account Details (
                                                {
                                                    agentDetailAPI
                                                        ?.userBankdetails.length
                                                }
                                                )
                                            </Typography>
                                            <ArrowForward className="arrow-btn" />
                                        </Stack>
                                    </Button>

                                    <Card
                                        className="kyc-documents-card card-redius"
                                        sx={{ mb: 2 }}
                                    >
                                        <Stack className="kyc-quiz-info-contianer">
                                            <Box>
                                                <Typography variant="h6">
                                                    Overall Confidence Score
                                                </Typography>
                                                {/* <Stack flexDirection="row">
                                                    <Check className="check-color" />
                                                    <Typography
                                                        variant="body2"
                                                        className="text-sm-gray"
                                                    >
                                                        Good credit score
                                                    </Typography>
                                                </Stack> */}
                                                <Stack flexDirection="row">
                                                    <Check className="check-color" />
                                                    <Typography
                                                        variant="body2"
                                                        className="text-sm-gray"
                                                    >
                                                        KYC Completed
                                                    </Typography>
                                                </Stack>
                                                <Stack flexDirection="row">
                                                    <Check className="check-color" />
                                                    <Typography
                                                        variant="body2"
                                                        className="text-sm-gray"
                                                    >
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
                                                    size={90}
                                                    thickness={4.5}
                                                    background={
                                                        theme.palette.primary
                                                            .dark
                                                    }
                                                    showPercentage
                                                    colors={
                                                        circularProgressColors
                                                    }
                                                />
                                            </Box>
                                        </Stack>

                                        <Divider className="divider" />

                                        <Typography variant="h6">
                                            Psychometric Analysis Results
                                        </Typography>

                                        <Stack
                                            className="kyc-quiz-info-contianer"
                                            sx={{ mt: 2 }}
                                        >
                                            <Box>
                                                <Typography variant="h5">
                                                    Grit
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    className="details-item"
                                                >
                                                    Persistent in overcoming
                                                    challenges for sales
                                                    success.
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <PerformanceProgress
                                                    progressValue={Number(
                                                        agentDetailAPI?.userPsychometric.find(
                                                            (item) =>
                                                                item.category ===
                                                                'Grit'
                                                        )?.scorevalue
                                                    )}
                                                    maxValue={100}
                                                    size={70}
                                                    showPercentage
                                                    thickness={4}
                                                    background={
                                                        theme.palette.primary
                                                            .dark
                                                    }
                                                    colors={
                                                        circularProgressColors
                                                    }
                                                />
                                            </Box>
                                        </Stack>

                                        <Divider className="divider" />

                                        <Stack className="kyc-quiz-info-contianer">
                                            <Box>
                                                <Typography variant="h5">
                                                    Extraversion
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    className="details-item"
                                                >
                                                    Outgoing and sociable,
                                                    fostering positive
                                                    connections.
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <PerformanceProgress
                                                    progressValue={Number(
                                                        agentDetailAPI?.userPsychometric.find(
                                                            (item) =>
                                                                item.category ===
                                                                'Extraversion'
                                                        )?.scorevalue
                                                    )}
                                                    maxValue={100}
                                                    size={70}
                                                    showPercentage
                                                    thickness={4}
                                                    background={
                                                        theme.palette.primary
                                                            .dark
                                                    }
                                                    colors={
                                                        circularProgressColors
                                                    }
                                                />
                                            </Box>
                                        </Stack>

                                        <Divider className="divider" />

                                        <Stack className="kyc-quiz-info-contianer">
                                            <Box>
                                                <Typography variant="h5">
                                                    Persuasion
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    className="details-item"
                                                >
                                                    Effective communicator,
                                                    adept at conveying product
                                                    value.
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <PerformanceProgress
                                                    progressValue={Number(
                                                        agentDetailAPI?.userPsychometric.find(
                                                            (item) =>
                                                                item.category ===
                                                                'Persuasion'
                                                        )?.scorevalue
                                                    )}
                                                    maxValue={100}
                                                    size={70}
                                                    showPercentage
                                                    thickness={4}
                                                    background={
                                                        theme.palette.primary
                                                            .dark
                                                    }
                                                    colors={
                                                        circularProgressColors
                                                    }
                                                />
                                            </Box>
                                        </Stack>

                                        <Divider className="divider" />

                                        <Stack className="kyc-quiz-info-contianer">
                                            <Box>
                                                <Typography variant="h5">
                                                    Growth Mindset
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    className="details-item"
                                                >
                                                    Embraces learning and adapts
                                                    for ongoing sales
                                                    improvement.
                                                </Typography>
                                            </Box>
                                            <Box>
                                                <PerformanceProgress
                                                    progressValue={Number(
                                                        agentDetailAPI?.userPsychometric.find(
                                                            (item) =>
                                                                item.category ===
                                                                'Growth Mindset'
                                                        )?.scorevalue
                                                    )}
                                                    maxValue={100}
                                                    size={70}
                                                    showPercentage
                                                    thickness={4}
                                                    background={
                                                        theme.palette.primary
                                                            .dark
                                                    }
                                                    colors={
                                                        circularProgressColors
                                                    }
                                                />
                                            </Box>
                                        </Stack>

                                        <Divider className="divider" />

                                        <Button
                                            className="kyc-quiz-info-contianer"
                                            onClick={handleClickOpen}
                                            variant="text"
                                            fullWidth
                                            disableRipple
                                            sx={{ p: 0 }}
                                        >
                                            <Typography variant="h6">
                                                VIEW TEST ANSWERS
                                            </Typography>
                                            <Box className="arrow-btn">
                                                <ArrowForward />
                                            </Box>
                                        </Button>
                                    </Card>
                                </Box>
                            )}

                            {agentDetailAPI?.stagecode === 'APED' && (
                                <Stack gap={1} py={2}>
                                    <Button
                                        onClick={handleApproveAgent}
                                        variant="contained"
                                        sx={{
                                            backgroundColor: 'common.greenWarm',
                                            transition: '0.1s',
                                            '&:hover': {
                                                backgroundColor:
                                                    'common.darkGreen',
                                            },
                                        }}
                                    >
                                        APPROVE CANDIDATE
                                    </Button>
                                    <Button
                                        onClick={handleDenyOnboarding}
                                        variant="text"
                                        sx={{
                                            color: 'common.redWarning',
                                        }}
                                    >
                                        DENY CANDIDATE
                                    </Button>
                                </Stack>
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

                            <AgentQuestionAnswers
                                open={open}
                                handleClose={handleClose}
                                getUserQuestionAnswers={getUserQuestionAnswers}
                                questionAnswerData={questionAnswerData}
                            />
                        </>
                    )}
                </AgentDrawerStyles>
            )}
        </Drawer>
    )
}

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
    '.details-item': {
        color: theme.palette.common.lightgrey,
        marginBottom: theme.spacing(0.5),
    },
    '.details-text': {
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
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
        background: theme.palette.background.paper,
    },
    '.check-color': {
        color: theme.palette.common.lightGreen,
    },
    '.red-icon': {
        color: theme.palette.common.redWarning,
    },
    '.border-padding': {
        paddingTop: theme.spacing(1.5),
        paddingBottom: theme.spacing(1.5),
    },
    '.drawer-precent-btn-green': {
        background: theme.palette.common.greenWarm,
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
        marginBottom: theme.spacing(0.5),
    },
    '.margin-top-bottom': {
        marginTop: theme.spacing(0.5),
        marginBottom: theme.spacing(0.5),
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
        color: theme.palette.common.lightThemeBlue,
        fontSize: '16px',
        fontWeight: '700',
    },
    '.kyc-quiz-info-contianer': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.spacing(2),
    },
    '.drawer-docs': {
        background: theme.palette.primary.dark,
        padding: theme.spacing(2),
        borderRadius: theme.spacing(2),
        position: 'relative',
    },
}))
