import DoneIcon from '@mui/icons-material/Done'
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'
import {
    Box,
    Chip,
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
import { Link } from 'react-router-dom'
import { FormStepper } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    AddAgentBankAccounts,
    AddAgentKyc,
} from 'src/modules/addAgentV2/components'
import { useAgentBoardingContext } from 'src/providers'
import { EAddAgentSteps, useAddAgentContext } from 'src/providers/addAgent'
import { QuizQuestion } from './QuizQuestions'

export const OnboardingStepperForm = () => {
    const { isDesktop } = useViewPort()

    const { activeStep, formSteps, setActiveStep } = useAddAgentContext()
    const ref = useRef<HTMLDivElement | null>(null)

    const { agentDetailAPI } = useAgentBoardingContext()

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
    console.log(formSteps)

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

                        <Typography className="sidebar-main-title">
                            Welcome to WealthRight, {agentDetailAPI?.firstName}!
                        </Typography>

                        <Stack
                            // component={Link}
                            // href=""
                            // target="_blank"
                            // underline="hover"
                            direction="row"
                            gap={1}
                        >
                            <Typography color="info.main" fontWeight={700}>
                                KNOW MORE ABOUT US
                            </Typography>
                            <OpenInNewOutlinedIcon color="info" />
                        </Stack>
                    </Stack>

                    <Stack gap={2}>
                        <Chip
                            color="primary"
                            sx={{ fontWeight: 700 }}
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

                        <Divider />
                        <Link
                            style={{ textDecoration: 'none' }}
                            to="https://www.wealth-right.com/contact"
                        >
                            <Stack direction="row" gap={1}>
                                <Typography color="info.main" fontWeight={700}>
                                    Contact Support
                                </Typography>
                                <HelpOutlineOutlinedIcon color="info" />
                            </Stack>
                        </Link>
                    </Stack>
                </Stack>
            ) : null}

            <Box>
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
            </Box>
        </OnboardingStepperFormStyles>
    )
}

const OnboardingStepperFormStyles = styled(Box)(({ theme }) => ({
    '.login-sidebar': {
        padding: theme.spacing(5, 5, 3, 5),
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
        // background: '#0A5F75',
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
