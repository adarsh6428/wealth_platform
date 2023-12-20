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
import { useCallback, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FormStepper } from 'src/components'
import { OnboardingAgentSteps, useOnboardingAgentContext } from 'src/providers'
import { AddAgentKyc, AddBankAccount } from '.'

export const OnboardingSteps = [
    'KYC',
    'Bank Account Details',
] as OnboardingAgentSteps[]
export const OnboardingStepperForm = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const { activeStep, setActiveStep } = useOnboardingAgentContext()

    const updateURLParams = useCallback(
        (key: string, value: string) => {
            searchParams.set(key, value)
            setSearchParams(searchParams)
        },
        [searchParams, setSearchParams]
    )

    useEffect(() => {
        updateURLParams('activeStep', activeStep)
        if (searchParams.get('activeStep') === 'Bank Account Details') {
            setActiveStep(OnboardingAgentSteps.bankAccount)
        } else if (searchParams.get('activeStep') === 'KYC') {
            setActiveStep(OnboardingAgentSteps.kyc)
        }
    }, [activeStep, searchParams, setActiveStep, updateURLParams])

    return (
        <OnboardingStepperFormStyles
            component="main"
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '430px 1fr' },
            }}
            minHeight="100vh"
        >
            <Box className="login-sidebar">
                <Box>
                    <img
                        src="/public/assets/images/logo.svg"
                        className="logo"
                        alt="WealthRight Logo"
                    />

                    <Typography className="sidebar-main-title">
                        Welcome to WealthRight, Rohan!
                    </Typography>
                    <Typography className="link-with-icon">
                        KNOW MORE ABOUT US <OpenInNewOutlinedIcon />
                    </Typography>
                </Box>

                <Box>
                    <Chip
                        className="sidebar-roles-chip"
                        label="Role - Broker Qualified Person"
                    />
                    <Typography className="sidebar-resp-title">
                        You&apos;ll be able to perform the following activities
                        on the platform...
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

            <Box sx={{ background: '#1A2A30' }}>
                <FormStepper
                    disableNext={activeStep !== OnboardingAgentSteps.kyc}
                    showControls
                    variant="primary"
                    onChange={(step) => setActiveStep(step)}
                    steps={OnboardingSteps.map((step) => ({
                        label: step,
                        value: step,
                    }))}
                    activeStep={activeStep}
                />

                {activeStep === OnboardingAgentSteps.kyc && <AddAgentKyc />}
                {activeStep === OnboardingAgentSteps.bankAccount && (
                    <AddBankAccount />
                )}
            </Box>
        </OnboardingStepperFormStyles>
    )
}

const OnboardingStepperFormStyles = styled(Box)(({ theme }) => ({
    '.login-sidebar': {
        padding: theme.spacing(5),
        width: '100%',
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
