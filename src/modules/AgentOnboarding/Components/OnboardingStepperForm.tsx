import {
    Done,
    ErrorOutlineOutlined,
    HelpOutlineOutlined,
    OpenInNewOutlined,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Chip,
    Dialog,
    Divider,
    IconButton,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FormStepper } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    AddAgentBankAccounts,
    AddAgentKyc,
} from 'src/modules/addAgentV2/components'
import { EAddAgentSteps, useAddAgentContext } from 'src/providers/addAgent'
import { QuizQuestion } from './QuizQuestions'

export const OnboardingStepperForm = () => {
    const { isDesktop } = useViewPort()

    const { activeStep, formSteps, setActiveStep, AgentData } =
        useAddAgentContext()
    const ref = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        ref.current?.scrollTo(0, 0)
    }, [activeStep])

    const disabledPrev = useMemo(() => {
        const stepMap = {
            [EAddAgentSteps.kyc]: true,
            // [EAddAgentSteps.addDetail]: false,
            // [EAddAgentSteps.addDoc]: true,
            [EAddAgentSteps.addBankAccounts]: false,
        }
        return stepMap[activeStep as keyof typeof stepMap] ?? false
    }, [activeStep])

    const disabledNext = useMemo(() => {
        const stepMap = {
            [EAddAgentSteps.kyc]: true,
            // [EAddAgentSteps.addDetail]: true,
            // [EAddAgentSteps.addDoc]: false,
            [EAddAgentSteps.addBankAccounts]: true,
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
                <Stack className="login-sidebar">
                    <Stack gap={2}>
                        <Box
                            component="img"
                            src="/assets/images/logo.svg"
                            className="logo"
                            alt="WealthRight Logo"
                        />

                        <Typography variant="h1" className="sidebar-main-title">
                            Welcome to WealthRight,
                            <Typography
                                variant="h1"
                                className="sidebar-main-title"
                                sx={{
                                    width: '100%',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                }}
                            >
                                {AgentData?.firstName}!
                            </Typography>
                        </Typography>

                        <Link
                            to="https://www.wealth-right.com/about"
                            style={{ width: '100%', textDecoration: 'none' }}
                        >
                            <Stack direction="row" gap={1}>
                                <Typography color="info.main" fontWeight={700}>
                                    KNOW MORE ABOUT US
                                </Typography>
                                <OpenInNewOutlined color="info" />
                            </Stack>
                        </Link>
                    </Stack>

                    <Stack gap={2}>
                        <Chip
                            color="primary"
                            sx={{ fontWeight: 700 }}
                            label={`Role - ${AgentData?.roleName}`}
                        />
                        <Typography variant="h6" sx={{ mt: 2 }}>
                            You&apos;ll be able to perform the following
                            activities on the platform...
                        </Typography>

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

                        <Divider />
                        <Link
                            style={{ textDecoration: 'none' }}
                            target="_blank"
                            to="https://www.wealth-right.com/contact"
                        >
                            <Stack direction="row" gap={1}>
                                <Typography color="info.main" fontWeight={700}>
                                    Contact Support
                                </Typography>
                                <HelpOutlineOutlined color="info" />
                            </Stack>
                        </Link>
                    </Stack>
                </Stack>
            ) : null}

            <Stack flex={1}>
                <FormStepper
                    onChange={(step) => setActiveStep(step)}
                    steps={formSteps}
                    showControls
                    activeStep={activeStep}
                    disableNext={disabledNext}
                    disablePrev={disabledPrev}
                />
                {activeStep === EAddAgentSteps.kyc && <AddAgentKyc />}
                {activeStep === EAddAgentSteps.addBankAccounts && (
                    <AddAgentBankAccounts />
                )}
                {activeStep === EAddAgentSteps.aboutYou && <QuizQuestion />}
            </Stack>

            {AgentData?.stagecode === 'AREJ' && <RejectedAgentDialog />}
        </OnboardingStepperFormStyles>
    )
}

const RejectedAgentDialog = () => {
    const theme = useTheme()
    return (
        <Dialog
            open
            PaperProps={{
                style: {
                    padding: theme.spacing(4),
                    // background: theme.palette.common.redWarning,
                },
            }}
        >
            <Stack alignItems="center" gap={2}>
                <IconButton disableRipple>
                    <ErrorOutlineOutlined
                        sx={{
                            fontSize: theme.spacing(7.5),
                            color: theme.palette.common.redWarning,
                        }}
                    />
                </IconButton>

                <Typography variant="h6">
                    Your application is rejected by Agent Manager
                </Typography>

                <Button
                    href="/agent-onboarding/logout"
                    variant="text"
                    sx={{
                        fontSize: theme.spacing(1.75),
                        color: theme.palette.common.redWarning,
                    }}
                >
                    Logout
                </Button>
            </Stack>
        </Dialog>
    )
}

const OnboardingStepperFormStyles = styled(Box)(({ theme }) => ({
    '.login-sidebar': {
        padding: theme.spacing(5, 5, 3, 5),
        width: '100%',
        minHeight: '100vh',
        height: 'min-content',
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
