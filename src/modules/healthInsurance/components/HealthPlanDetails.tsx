import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ShareIcon from '@mui/icons-material/Share'
import SlideshowIcon from '@mui/icons-material/Slideshow'
import {
    Box,
    Button,
    Collapse,
    Container,
    Divider,
    Grid,
    IconButton,
    Stack,
    Tab,
    Tabs,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { Fragment, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import {
    HealthInsuranceSteps,
    useHealthContext,
} from 'src/providers/health/context'
import { HealthIndividualPlanDetails } from '../health.constants'
import { CashLessHospitalComponent } from './CashLessHospitals'

export const HealthPlanDetails = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()
    const [openMenus, setOpenMenus] = useState<boolean[]>([true, true])

    const handleMenuToggle = (index: number) => {
        const updatedOpenMenus = [...openMenus]
        updatedOpenMenus[index] = !openMenus[index]
        setOpenMenus(updatedOpenMenus)
    }

    const [isPlanDetailsTabIndex, setIsPlanDetailsTabIndex] = useState(0)

    const tabsData = [
        ...HealthIndividualPlanDetails.map((healthPlan) => ({
            label: healthPlan.name,
            id: healthPlan.id,
        })),
        {
            label: 'Cashless Hospitals',
            id: 'cashlessHospitals',
        },
    ]

    interface TabPanelProps {
        children?: React.ReactNode
        index: number
        value: number
    }

    function CustomTabPanel(props: TabPanelProps) {
        const { children, value, index, ...other } = props

        return (
            <div
                role="tabpanel"
                hidden={value !== index}
                id={`tabpanel-${index}`}
                {...other}
            >
                {value === index && <Box>{children}</Box>}
            </div>
        )
    }

    const handlePlanTabChange = (
        event: React.SyntheticEvent,
        newValue: number
    ) => {
        setIsPlanDetailsTabIndex(newValue)
    }

    const { setActiveStep } = useHealthContext()

    return (
        <HealthPlanDetailsStyle>
            <Header
                options={{
                    icon: {
                        secondary: <ShareIcon />,
                    },
                    iconAction: {
                        primary: () =>
                            setActiveStep(HealthInsuranceSteps.offersList),
                    },
                    text: {
                        title: 'Plan Details',
                        subtitle: "Rohan's Indemnity Health Coverage",
                    },
                }}
            />

            <Container
                sx={{
                    padding: '20px',
                    paddingBottom: '60px',
                    backgroundColor: theme.palette.background.paper,
                }}
            >
                <Stack
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        flexDirection: 'row',
                        gap: 2,
                    }}
                >
                    <Box
                        sx={{
                            width: 100,
                            height: 50,
                            background: theme.palette.common.black,
                            borderRadius: '8px',
                        }}
                    />

                    <Typography
                        variant="body1"
                        fontSize={16}
                        lineHeight={1.5}
                        fontWeight={700}
                        flex={1}
                    >
                        Family Health Protector
                    </Typography>
                </Stack>

                <Grid container spacing={1.5} sx={{ marginTop: 2 }}>
                    <Grid item xs={12}>
                        <Typography
                            fontSize={14}
                            fontWeight={400}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            Room Rent Limit
                        </Typography>
                        <Typography
                            fontSize={14}
                            fontWeight={700}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            Single Private A/C Room
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography
                            fontSize={14}
                            fontWeight={400}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            No Claim Bonus
                        </Typography>
                        <Typography
                            fontSize={14}
                            fontWeight={700}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            25%
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography
                            fontSize={14}
                            fontWeight={400}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            Waiting Period
                        </Typography>
                        <Typography
                            fontSize={14}
                            fontWeight={700}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            3Y
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography
                            fontSize={14}
                            fontWeight={400}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            Co-pay
                        </Typography>
                        <Typography
                            fontSize={14}
                            fontWeight={700}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            10%
                        </Typography>
                    </Grid>
                    <Grid item xs={6}>
                        <Typography
                            fontSize={14}
                            fontWeight={400}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            Sum Assured
                        </Typography>
                        <Typography
                            fontSize={14}
                            fontWeight={700}
                            sx={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: '1',
                                WebkitBoxOrient: 'vertical',
                            }}
                        >
                            5L
                        </Typography>
                    </Grid>
                </Grid>
            </Container>

            <Container
                sx={{
                    backgroundColor: theme.palette.primary.main,
                    marginBottom: isDesktop ? '0' : '80px',
                }}
            >
                <Stack
                    bgcolor="info.main"
                    sx={{
                        display: 'flex',
                        marginTop: '-20px',
                        flexDirection: 'row',
                        borderRadius: 1,
                    }}
                >
                    <IconButton
                        className="action-buttons"
                        sx={{
                            flex: 1,
                            color: theme.palette.common.white,
                        }}
                    >
                        <SlideshowIcon />
                    </IconButton>
                    <Divider
                        variant="middle"
                        orientation="vertical"
                        sx={{ backgroundColor: theme.palette.common.white }}
                        flexItem
                    />
                    <IconButton
                        color="primary"
                        className="action-buttons"
                        sx={{
                            flex: 1,
                            color: theme.palette.common.white,
                        }}
                    >
                        <SlideshowIcon />
                    </IconButton>
                </Stack>

                <Tabs
                    value={isPlanDetailsTabIndex}
                    onChange={handlePlanTabChange}
                    variant="scrollable"
                    scrollButtons={false}
                    textColor="secondary"
                    indicatorColor="secondary"
                    TabIndicatorProps={{}}
                    aria-label="scrollable prevent tabs example"
                    className="tabs"
                >
                    {tabsData.map((healthPlan, index) => (
                        <Tab
                            key={healthPlan.id}
                            label={healthPlan.label}
                            style={{
                                fontWeight:
                                    index !== isPlanDetailsTabIndex
                                        ? '400'
                                        : '700',
                                color: 'white',
                            }}
                        />
                    ))}
                </Tabs>

                {
                    // Loop Tabs
                    HealthIndividualPlanDetails.map((healthPlan, index) => (
                        <CustomTabPanel
                            key={healthPlan.id}
                            value={isPlanDetailsTabIndex}
                            index={index}
                        >
                            {healthPlan.details.map(
                                (healthPlanDetailsInfo, index) =>
                                    healthPlanDetailsInfo.isCollapsible ? (
                                        <Fragment
                                            key={healthPlanDetailsInfo.name}
                                        >
                                            <Stack
                                                key={healthPlanDetailsInfo.name}
                                                sx={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 2,
                                                    flexDirection: 'row',
                                                }}
                                            >
                                                <Typography
                                                    variant="h6"
                                                    className="plan-desc-title"
                                                    gutterBottom
                                                >
                                                    {healthPlanDetailsInfo.name}
                                                </Typography>
                                                <IconButton
                                                    onClick={() =>
                                                        handleMenuToggle(index)
                                                    }
                                                >
                                                    {openMenus[index] ? (
                                                        <ExpandLessIcon />
                                                    ) : (
                                                        <ExpandMoreIcon />
                                                    )}
                                                </IconButton>
                                            </Stack>
                                            {healthPlanDetailsInfo.descriptions.map(
                                                (
                                                    healthPlanDetailsDescription
                                                ) => (
                                                    <Collapse
                                                        className="collapse-item"
                                                        key={
                                                            healthPlanDetailsDescription.title
                                                        }
                                                        in={openMenus[index]}
                                                    >
                                                        <Stack className="plan-details">
                                                            <IconButton className="customIconButton">
                                                                {healthPlanDetailsInfo.icon ===
                                                                'tick' ? (
                                                                    <CheckIcon
                                                                        sx={{
                                                                            fontSize:
                                                                                '16px',
                                                                        }}
                                                                    />
                                                                ) : healthPlanDetailsInfo.icon ===
                                                                  'cross' ? (
                                                                    <CloseIcon />
                                                                ) : null}
                                                            </IconButton>
                                                            <Box
                                                                sx={{ flex: 1 }}
                                                            >
                                                                <Typography
                                                                    sx={{
                                                                        fontWeight: 700,
                                                                        lineHeight:
                                                                            '24px',
                                                                    }}
                                                                >
                                                                    {
                                                                        healthPlanDetailsDescription.title
                                                                    }
                                                                </Typography>
                                                                <Typography
                                                                    sx={{
                                                                        fontSize:
                                                                            '14px',
                                                                        fontWeight: 400,
                                                                    }}
                                                                >
                                                                    {
                                                                        healthPlanDetailsDescription.subtitle
                                                                    }
                                                                </Typography>
                                                            </Box>
                                                        </Stack>
                                                    </Collapse>
                                                )
                                            )}
                                            <Divider />
                                        </Fragment>
                                    ) : (
                                        <Fragment
                                            key={healthPlanDetailsInfo.name}
                                        >
                                            <Typography
                                                variant="h6"
                                                className="plan-desc-title"
                                                gutterBottom
                                            >
                                                {healthPlanDetailsInfo.name}
                                            </Typography>
                                            {healthPlanDetailsInfo.descriptions.map(
                                                (
                                                    healthPlanDetailsDescription
                                                ) => (
                                                    <Stack
                                                        key={
                                                            healthPlanDetailsDescription.title
                                                        }
                                                        className="plan-details"
                                                    >
                                                        <IconButton className="customIconButton">
                                                            {healthPlanDetailsInfo.icon ===
                                                            'tick' ? (
                                                                <CheckIcon
                                                                    sx={{
                                                                        fontSize:
                                                                            '16px',
                                                                    }}
                                                                />
                                                            ) : healthPlanDetailsInfo.icon ===
                                                              'cross' ? (
                                                                <CloseIcon
                                                                    sx={{
                                                                        fontSize:
                                                                            '16px',
                                                                    }}
                                                                />
                                                            ) : null}
                                                        </IconButton>
                                                        <Box sx={{ flex: 1 }}>
                                                            <Typography
                                                                sx={{
                                                                    fontWeight: 700,
                                                                    lineHeight:
                                                                        '24px',
                                                                }}
                                                            >
                                                                {
                                                                    healthPlanDetailsDescription.title
                                                                }
                                                            </Typography>
                                                            <Typography
                                                                sx={{
                                                                    fontSize:
                                                                        '14px',
                                                                    letterSpacing:
                                                                        'normal',
                                                                }}
                                                            >
                                                                {
                                                                    healthPlanDetailsDescription.subtitle
                                                                }
                                                            </Typography>
                                                        </Box>
                                                    </Stack>
                                                )
                                            )}
                                        </Fragment>
                                    )
                            )}
                        </CustomTabPanel>
                    ))
                }

                {
                    // Custom Tabs
                    tabsData.map((tab, index) =>
                        tab.id === 'cashlessHospitals' ? (
                            <CustomTabPanel
                                key={tab.id}
                                value={isPlanDetailsTabIndex}
                                index={index}
                            >
                                <CashLessHospitalComponent />
                            </CustomTabPanel>
                        ) : null
                    )
                }
            </Container>

            <Stack className="footer-container">
                <Button sx={{ flex: 1 }} variant="contained" color="info">
                    PURCHASE AT ₹2,394 / M
                </Button>
            </Stack>
        </HealthPlanDetailsStyle>
    )
}

const HealthPlanDetailsStyle = styled(Stack)(({ theme }) => ({
    '.customIconButton': {
        padding: '8px',
        backgroundColor: theme.palette.info.main,
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    '.collapse-item': {
        fontSize: '16px',
    },
    '.tabs': {
        marginTop: '8px',
        borderBottom: '2px solid #FFF',
        marginLeft: '-16px',
        marginRight: '-16px',
    },
    '.plan-details': {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: '16px',
        marginTop: '8px',
        marginBottom: '4px',
    },
    '.plan-desc-title': {
        marginTop: '16px',
        fontSize: '20px',
        fontWeight: '700',
        flex: 1,
    },
    '.footer-container': {
        gap: '12px',
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#000',
        padding: '16px',
        justifyContent: 'center',
        marginTop: 0,
        alignItems: 'center',
        flexDirection: 'row',
        [theme.breakpoints.up('md')]: {
            position: 'relative',
            backgroundColor: '',
            justifyContent: 'flex-end',
        },
    },
}))
