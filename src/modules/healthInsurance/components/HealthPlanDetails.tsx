import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ShareIcon from '@mui/icons-material/Share'
import SlideshowIcon from '@mui/icons-material/Slideshow'
import {
    Box,
    Button,
    CircularProgress,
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
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useHealthContext } from 'src/providers/health'
import { HealthInsuranceSteps } from 'src/utilities'
import { useHealthApiRequest } from '../hooks'
import { CashLessHospitalComponent } from './CashLessHospitals'

export const HealthPlanDetails = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { setActiveStep, healthCoverageSelection } = useHealthContext()
    const [openMenus, setOpenMenus] = useState<boolean>(true)
    const [isPlanDetailsTabIndex, setIsPlanDetailsTabIndex] = useState(0)

    const handleMenuToggle = () => {
        setOpenMenus(!openMenus)
    }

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
                className="tab-panel"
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

    const location = useLocation()
    const searchParams = new URLSearchParams(location.search)
    const productID = searchParams.get('productID')

    const { healthProductSuggestion, customProductSuggestion } =
        useHealthApiRequest()
    const healthOfferPlan = healthProductSuggestion.find(
        (item) => item.ProductID.toString() === productID
    )

    useEffect(() => {
        setActiveStep(HealthInsuranceSteps.planDetails)
    }, [setActiveStep])

    return (
        <HealthPlanDetailsStyle>
            <Header
                options={{
                    icon: {
                        secondary: <ShareIcon />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                    text: {
                        title: 'Plan Details',
                        subtitle: `Rohan's ${healthCoverageSelection} Health Coverage`,
                    },
                }}
            />

            {customProductSuggestion.isLoading ? (
                <Box className="loader">
                    <CircularProgress
                        sx={{
                            color: theme.palette.common.white,
                        }}
                    />
                </Box>
            ) : healthOfferPlan ? (
                <Container sx={{ px: 0 }}>
                    <Box sx={{ padding: '20px' }}>
                        <Stack
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                flexDirection: 'row',
                                gap: 2,
                            }}
                        >
                            <Box
                                component="img"
                                sx={{ borderRadius: 1 }}
                                src="https://picsum.photos/100/50"
                            />

                            <Typography
                                variant="body1"
                                fontSize={16}
                                lineHeight={1.5}
                                fontWeight={700}
                                flex={1}
                            >
                                {healthOfferPlan?.ProductName}
                            </Typography>
                        </Stack>

                        <Grid container spacing={1} sx={{ marginTop: 2 }}>
                            <Grid item xs={6} component="div">
                                <Typography className="plan-features">
                                    Co-pay
                                </Typography>
                                <Typography className="plan-features bold">
                                    {
                                        healthOfferPlan?.ProductFeatures.find(
                                            (feature) =>
                                                feature.FeatureID === '21'
                                        )?.LongDescription
                                    }
                                </Typography>
                            </Grid>

                            <Grid item xs={6} component="div">
                                <Typography className="plan-features">
                                    Waiting Period
                                </Typography>
                                <Typography className="plan-features bold">
                                    {
                                        healthOfferPlan?.ProductFeatures.find(
                                            (feature) =>
                                                feature.SubFeatureID === '26' &&
                                                feature.FeatureID === '20'
                                        )?.LongDescription
                                    }
                                </Typography>
                            </Grid>
                        </Grid>
                    </Box>

                    <Stack className="action-buttons-container">
                        <IconButton className="action-buttons">
                            <SlideshowIcon />
                        </IconButton>
                        <Divider
                            variant="middle"
                            orientation="vertical"
                            sx={{ backgroundColor: theme.palette.divider }}
                            flexItem
                        />
                        <IconButton className="action-buttons">
                            <Box
                                component="img"
                                src="/assets/images/downloadOutlined.svg"
                            />
                        </IconButton>
                    </Stack>
                    <Box className="floating-box">
                        <Tabs
                            value={isPlanDetailsTabIndex}
                            onChange={handlePlanTabChange}
                            variant="scrollable"
                            scrollButtons={false}
                            textColor="secondary"
                            indicatorColor="secondary"
                            TabIndicatorProps={{}}
                            className="tabs"
                        >
                            <Tab
                                label="Features"
                                sx={{
                                    fontWeight:
                                        isPlanDetailsTabIndex !== 0
                                            ? '400'
                                            : '700',
                                    color: theme.palette.common.white,
                                }}
                            />
                            <Tab
                                label="Coverages"
                                sx={{
                                    fontWeight:
                                        isPlanDetailsTabIndex !== 1
                                            ? '400'
                                            : '700',
                                    color: theme.palette.common.white,
                                }}
                            />
                            <Tab
                                label="Cashless Hospitals"
                                sx={{
                                    fontWeight:
                                        isPlanDetailsTabIndex !== 2
                                            ? '400'
                                            : '700',
                                    color: theme.palette.common.white,
                                }}
                            />
                        </Tabs>

                        <CustomTabPanel value={isPlanDetailsTabIndex} index={0}>
                            <Stack className="collapsible-feature-title">
                                <Typography
                                    variant="h6"
                                    className="plan-desc-title"
                                    gutterBottom
                                >
                                    Top Features
                                </Typography>
                                <IconButton onClick={() => handleMenuToggle()}>
                                    {openMenus ? (
                                        <ExpandLessIcon />
                                    ) : (
                                        <ExpandMoreIcon />
                                    )}
                                </IconButton>
                            </Stack>

                            {healthOfferPlan?.ProductFeatures.map((item) =>
                                item.FeaturePresent === '1' ? (
                                    <Collapse
                                        className="collapse-item"
                                        key={item.FeatureID}
                                        in={openMenus}
                                    >
                                        <Stack className="plan-details">
                                            <IconButton className="customIconButton">
                                                <CheckIcon className="collapse-item" />
                                            </IconButton>
                                            <Box flex="1">
                                                <Typography className="product-feature-subtitle">
                                                    {item.FeaturesName}
                                                </Typography>
                                                <Typography className="product-feature-description">
                                                    {item.Description}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Collapse>
                                ) : null
                            )}
                        </CustomTabPanel>

                        <CustomTabPanel value={isPlanDetailsTabIndex} index={1}>
                            <Stack className="collapsible-feature-title">
                                <Typography
                                    variant="h6"
                                    className="plan-desc-title"
                                    gutterBottom
                                >
                                    What&apos;s Covered
                                </Typography>
                            </Stack>

                            {healthOfferPlan?.ProductFeatures.map((item) =>
                                item.ProductSummary_Class === '1' &&
                                item.FeaturePresent === '1' ? (
                                    <Stack
                                        className="plan-details"
                                        key={item.FeatureID}
                                    >
                                        <IconButton className="customIconButton">
                                            <CheckIcon
                                                sx={{
                                                    fontSize: '16px',
                                                }}
                                            />
                                        </IconButton>
                                        <Box flex="1">
                                            <Typography className="product-feature-subtitle">
                                                {item.FeaturesName}
                                            </Typography>
                                            <Typography className="product-feature-description">
                                                {item.Description}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                ) : null
                            )}

                            <Typography
                                variant="h6"
                                className="plan-desc-title"
                                gutterBottom
                            >
                                What&apos;s Not Covered
                            </Typography>

                            {healthOfferPlan?.ProductFeatures.map((item) =>
                                item.ProductSummary_Class === '2' &&
                                item.FeaturePresent === '1' ? (
                                    <Stack
                                        className="plan-details"
                                        key={item.FeatureID}
                                    >
                                        <IconButton className="customIconButton">
                                            <CloseIcon className="collapse-item" />
                                        </IconButton>
                                        <Box flex="1">
                                            <Typography className="product-feature-subtitle">
                                                {item.FeaturesName}
                                            </Typography>
                                            <Typography className="product-feature-description">
                                                {item.Description}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                ) : null
                            )}
                        </CustomTabPanel>

                        <CustomTabPanel value={isPlanDetailsTabIndex} index={2}>
                            <CashLessHospitalComponent />
                        </CustomTabPanel>
                    </Box>

                    <Stack className="footer-container">
                        <Button
                            sx={{ flex: 1 }}
                            variant="contained"
                            color="info"
                            onClick={() =>
                                navigate(
                                    `/${customerId}/health-insurance/customise-health-plan?productID=${productID}`
                                )
                            }
                        >
                            {`PURCHASE AT ₹${healthOfferPlan?.FinalPremiumTable[0].MODAL_PREM.toLocaleString()} / M`}
                        </Button>
                        <Typography className="footersubtitle">
                            {healthOfferPlan.FinalPremiumTable[0].MODAL_PREM !==
                            undefined
                                ? `₹${(
                                      healthOfferPlan.FinalPremiumTable[0]
                                          .MODAL_PREM * 12
                                  ).toLocaleString()} / YEAR`
                                : ''}
                        </Typography>
                    </Stack>
                </Container>
            ) : (
                <Container sx={{ px: 0, py: 2, textAlign: 'center' }}>
                    <Typography>There is some problem fetching data</Typography>
                </Container>
            )}
        </HealthPlanDetailsStyle>
    )
}

const HealthPlanDetailsStyle = styled(Box)(({ theme }) => ({
    background: theme.palette.background.paper,
    '.customIconButton': {
        padding: '8px',
        backgroundColor: theme.palette.info.main,
        borderRadius: '50%',
        color: theme.palette.common.white,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    '.collapse-item': {
        fontSize: '16px',
    },
    '.action-buttons-container': {
        display: 'flex',
        flexDirection: 'row',
        borderRadius: theme.spacing(1),
        marginLeft: '20px',
        marginRight: '20px',
        background: '#1B4753',
    },
    '.tabs': {
        marginTop: '8px',
        borderBottom: `2px solid ${theme.palette.common.white}`,
    },
    '.tab-panel': {
        padding: '0 20px',
    },
    '.product-feature-subtitle': {
        fontWeight: 700,
        lineHeight: '24px',
    },
    '.product-feature-description': {
        fontSize: '14px',
        lineHeight: '24px',
        fontWeight: 400,
    },
    '.collapsible-feature-title': {
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing(2),
        flexDirection: 'row',
    },
    '.plan-details': {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: theme.spacing(2),
        marginTop: theme.spacing(1),
        marginBottom: theme.spacing(0.5),
    },
    '.plan-desc-title': {
        marginTop: theme.spacing(3),
        fontSize: theme.spacing(2.5),
        fontWeight: '700',
        flex: 1,
    },
    '.floating-box': {
        paddingBottom: '100px',
        [theme.breakpoints.up('md')]: {
            paddingBottom: '0',
        },
    },
    '.plan-features': {
        fontSize: '14px',
        fontWeight: '400',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
        '&.bold': {
            fontWeight: '700',
        },
    },
    '.action-buttons': {
        flex: 1,
        color: theme.palette.common.white,
        borderRadius: 0,
    },
    '.footer-container': {
        gap: '12px',
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.palette.common.black,
        padding: '16px',
        justifyContent: 'center',
        marginTop: 0,
        alignItems: 'center',
        flexDirection: 'column',
        [theme.breakpoints.up('md')]: {
            position: 'relative',
        },
        '& button': {
            width: '100%',
        },
    },
    '.footersubtitle': {
        fontSize: '11px',
        fontWeight: 700,
        textTransform: 'uppercase',
    },
}))
