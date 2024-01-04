import DoneIcon from '@mui/icons-material/Done'
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'
import {
    Box,
    Button,
    Chip,
    Dialog,
    Divider,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useEffect, useMemo, useRef } from 'react'
import { FormStepper } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    AddBankAccounts,
    AddDetail,
    AddDocuments,
    AddKyc,
    UserCreated,
} from 'src/modules/addClient/components'
import {
    EAddClientSteps,
    useAddClientContext,
    useAgentBoardingContext,
} from 'src/providers'

export const OnboardingStepperForm = () => {
    const { isDesktop } = useViewPort()

    const { activeStep, formSteps, setActiveStep } = useAddClientContext()
    const ref = useRef<HTMLDivElement | null>(null)

    const { agentDetailAPI } = useAgentBoardingContext()

    useEffect(() => {
        ref.current?.scrollTo(0, 0)
    }, [activeStep])

    const disabledPrev = useMemo(() => {
        const stepMap = {
            [EAddClientSteps.kyc]: true,
            [EAddClientSteps.addDetail]: false,
            [EAddClientSteps.addDoc]: true,
            [EAddClientSteps.addBankAccounts]: false,
        }
        return stepMap[activeStep as keyof typeof stepMap] ?? false
    }, [activeStep])

    const disabledNext = useMemo(() => {
        const stepMap = {
            [EAddClientSteps.kyc]: true,
            [EAddClientSteps.addDetail]: true,
            [EAddClientSteps.addDoc]: false,
            [EAddClientSteps.addBankAccounts]: true,
        }
        return stepMap[activeStep as keyof typeof stepMap] ?? false
    }, [activeStep])

    return (
        <OnboardingStepperFormStyles
            component="main"
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '430px 1fr' },
            }}
            minHeight="100vh"
        >
            {isDesktop ? (
                <Box className="login-sidebar">
                    <Box>
                        <img
                            src="/public/assets/images/logo.svg"
                            className="logo"
                            alt="WealthRight Logo"
                        />

                        <Typography className="sidebar-main-title">
                            Welcome to WealthRight, {agentDetailAPI?.firstName}!
                        </Typography>
                        <Typography className="link-with-icon">
                            KNOW MORE ABOUT US <OpenInNewOutlinedIcon />
                        </Typography>
                    </Box>

                    <Box>
                        <Chip
                            className="sidebar-roles-chip"
                            label={`Role - ${agentDetailAPI?.roleName}`}
                        />
                        <Typography className="sidebar-resp-title">
                            You&apos;ll be able to perform the following
                            activities on the platform...
                        </Typography>

                        <List>
                            <ListItem className="form-list-item">
                                <ListItemIcon className="form-list-item-icon">
                                    <DoneIcon />
                                </ListItemIcon>
                                <ListItemText
                                    className="form-list-item-text"
                                    primary="Sell pre-underwritten Insurance policies"
                                />
                            </ListItem>
                            <ListItem className="form-list-item">
                                <ListItemIcon className="form-list-item-icon">
                                    <DoneIcon />
                                </ListItemIcon>
                                <ListItemText
                                    className="form-list-item-text"
                                    primary="Sell complex insurance policies via BQP"
                                />
                            </ListItem>
                            <ListItem className="form-list-item">
                                <ListItemIcon className="form-list-item-icon">
                                    <DoneIcon />
                                </ListItemIcon>
                                <ListItemText
                                    className="form-list-item-text"
                                    primary="Onboard more agents"
                                />
                            </ListItem>
                            <ListItem className="form-list-item">
                                <ListItemIcon className="form-list-item-icon">
                                    <DoneIcon />
                                </ListItemIcon>
                                <ListItemText
                                    className="form-list-item-text"
                                    primary="Another feature that could be decided later"
                                />
                            </ListItem>
                        </List>

                        <Divider sx={{ marginTop: 1 }} />

                        <Typography className="link-with-icon">
                            Contact Support <HelpOutlineOutlinedIcon />
                        </Typography>
                    </Box>
                </Box>
            ) : null}

            <Box sx={{ background: '#1A2A30' }}>
                {activeStep !== EAddClientSteps.userCreated && (
                    <FormStepper
                        onChange={(step) => setActiveStep(step)}
                        steps={formSteps.filter(
                            ({ value }) => value !== EAddClientSteps.userCreated
                        )}
                        showControls
                        activeStep={activeStep}
                        disableNext={disabledNext}
                        disablePrev={disabledPrev}
                    />
                )}

                {activeStep === EAddClientSteps.kyc && <AddKyc />}
                {activeStep === EAddClientSteps.addDetail && <AddDetail />}
                {activeStep === EAddClientSteps.addDoc && <AddDocuments />}
                {activeStep === EAddClientSteps.addBankAccounts && (
                    <AddBankAccounts />
                )}
                {activeStep === EAddClientSteps.userCreated && <UserCreated />}
            </Box>

            <OnboardingSuccessDialog />
        </OnboardingStepperFormStyles>
    )
}

export const OnboardingSuccessDialog = () => {
    const { agentDetailAPI } = useAgentBoardingContext()

    return (
        <Dialog
            fullWidth
            maxWidth="md"
            open={false}
            PaperProps={{
                style: {
                    background: '#003A4A',
                },
            }}
        >
            <OnboardingSuccessDialogStyles>
                <Box
                    height={103}
                    width={94}
                    justifyContent="center"
                    component="img"
                    src="/assets/images/logo.svg"
                />

                <Typography className="dialog-title">
                    {`Thank you for your interest & submitting the form, ${agentDetailAPI?.firstName}`}
                    !
                </Typography>

                <Typography className="dialog-bold-txt">
                    Your form has been submitted to one of our managers, You
                    will hear back from us soon.
                </Typography>

                <Typography className="dialog-txt">
                    Manager: Vikram Sharma, Mumbai | +91 8343 31 3913
                </Typography>

                <Divider className="dialog-divider" />

                <Typography className="dialog-bold-txt">
                    Stay tuned for further updates on your email and SMS.
                </Typography>

                <Button
                    variant="text"
                    className="close-item"
                    href="/agent-onboarding/logout"
                >
                    LOG OUT
                </Button>
            </OnboardingSuccessDialogStyles>
        </Dialog>
    )
}

const OnboardingSuccessDialogStyles = styled(Stack)(({ theme }) => ({
    gap: theme.spacing(2),
    alignItems: 'center',
    padding: '100px 0',
    '.big-tick-icon': {
        padding: theme.spacing(4),
        background: theme.palette.common.lightGreen,
    },
    '.dialog-title': {
        fontSize: theme.spacing(4),
        fontWeight: 900,
        lineHeight: '40px',
        maxWidth: 500,
        textAlign: 'center',
    },
    '.dialog-bold-txt': {
        fontSize: theme.spacing(1.8),
        fontWeight: 700,
        maxWidth: 500,
        textAlign: 'center',
    },
    '.dialog-txt': {
        fontSize: theme.spacing(1.7),
        fontWeight: 400,
    },
    '.dialog-divider': {
        background: theme.palette.common.white,
        height: '1px',
        width: '100%',
        maxWidth: '500px',
        opacity: '0.3',
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(2),
    },
    '.close-item': {
        position: 'absolute',
        top: '24px',
        right: '24px',
        fontSize: '13px',
        fontWeight: 700,
        color: theme.palette.common.white,
    },
}))

const OnboardingStepperFormStyles = styled(Box)(({ theme }) => ({
    '.login-sidebar': {
        padding: theme.spacing(5),
        width: '100%',
        height: '100vh',
        position: 'sticky',
        top: '0',
        backgroundColor: '#003A4A',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    '.logo': {
        width: 80,
    },
    '.sidebar-main-title': {
        fontSize: '3em',
        fontWeight: 900,
        lineHeight: '60px',
    },
    '.link-with-icon': {
        fontWeight: 700,
        color: theme.palette.info.light,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing(2.5),
        marginTop: theme.spacing(3),
    },
    '.sidebar-roles-chip': {
        background: '#0A5F75',
    },
    '.sidebar-resp-title': {
        fontWeight: 700,
        marginTop: theme.spacing(2),
    },
    '.form-list-item': {
        padding: 0,
        alignItems: 'center',
        '& .form-list-item-icon': {
            minWidth: '40px',
            color: theme.palette.common.lightGreen,
        },
        '& .form-list-item-text span': {
            fontSize: '16px',
        },
    },
}))
