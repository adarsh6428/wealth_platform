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
    Typography,
    styled,
} from '@mui/material'
import { useEffect, useMemo, useRef } from 'react'
import { FormStepper } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    AddBankAccounts,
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
            // [EAddClientSteps.addDetail]: false,
            [EAddClientSteps.addDoc]: true,
            [EAddClientSteps.addBankAccounts]: false,
        }
        return stepMap[activeStep as keyof typeof stepMap] ?? false
    }, [activeStep])

    const disabledNext = useMemo(() => {
        const stepMap = {
            [EAddClientSteps.kyc]: true,
            // [EAddClientSteps.addDetail]: true,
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
                            src="/assets/images/logo.svg"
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

            <Box>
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
                {/* {activeStep === EAddClientSteps.addDetail && <AddDetail />} */}
                {activeStep === EAddClientSteps.addDoc && <AddDocuments />}
                {activeStep === EAddClientSteps.addBankAccounts && (
                    <AddBankAccounts />
                )}
                {activeStep === EAddClientSteps.userCreated && <UserCreated />}
            </Box>
        </OnboardingStepperFormStyles>
    )
}

const OnboardingStepperFormStyles = styled(Box)(({ theme }) => ({
    '.login-sidebar': {
        padding: theme.spacing(5),
        width: '100%',
        height: '100vh',
        position: 'sticky',
        top: '0',
        backgroundColor: theme.palette.common.darkBlue,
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
