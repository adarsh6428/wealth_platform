import {
    Check,
    Close,
    ExpandLess,
    ExpandMore,
    FileDownloadOutlined,
    Share,
    Slideshow,
} from '@mui/icons-material'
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
import { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { CashLessHospitalComponent } from './CashLessHospitals'

export const HealthPlanDetails = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { customerData } = useCustomerContext()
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

    // const { healthProductSuggestion, customProductSuggestion } =
    //     useHealthApiRequest()
    // const healthOfferPlan = healthProductSuggestion.find(
    //     (item) => item.ProductID.toString() === productID
    // )

    const healthOfferPlan = {
        ProductName: 'Health Insurance',
        coPay: '24L',
        waitingPeriod: '1 Month',
        ProductFeatures: [
            {
                FeatureID: 'abc',
                FeaturesName: 'Test 1',
                Description: 'Text for Test 1',
            },
            {
                FeatureID: 'def',
                FeaturesName: 'Test 2',
                Description: 'Text for Test 2',
            },
            {
                FeatureID: 'ghi',
                FeaturesName: 'Test 3',
                Description: 'Text for Test 3',
            },
        ],
        modalPrem: 15000,
    }
    return (
        <HealthPlanDetailsStyle>
            <Header
                options={{
                    icon: {
                        secondary: <Share />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                    text: {
                        title: 'Plan Details',
                        subtitle: `${customerData?.firstName}'s Health Coverage`,
                    },
                }}
            />
            {/* // TODO: Fix the ternary condition
             */}
            {
                // customProductSuggestion.isLoading ? (
                //     <Box className="loader">
                //         <CircularProgress
                //             sx={{
                //                 color: theme.palette.common.white,
                //             }}
                //         />
                //     </Box>
                // ) :
                <Container sx={{ px: 0 }}>
                    <Box sx={{ padding: '20px' }}>
                        <Stack className="product-header-img">
                            <Box
                                component="img"
                                sx={{ borderRadius: 1 }}
                                src="https://picsum.photos/100/50"
                            />

                            <Typography variant="h6" flex={1}>
                                {healthOfferPlan?.ProductName}
                            </Typography>
                        </Stack>

                        <Grid container spacing={1} sx={{ marginTop: 2 }}>
                            <Grid item xs={6} component="div">
                                <Typography className="plan-features">
                                    Co-pay
                                </Typography>
                                <Typography className="plan-features bold">
                                    {healthOfferPlan.coPay}
                                </Typography>
                            </Grid>

                            <Grid item xs={6} component="div">
                                <Typography className="plan-features">
                                    Waiting Period
                                </Typography>
                                <Typography className="plan-features bold">
                                    {healthOfferPlan.waitingPeriod}
                                </Typography>
                            </Grid>
                        </Grid>
                    </Box>

                    <Stack className="action-buttons-container">
                        <IconButton className="action-buttons">
                            <Slideshow />
                        </IconButton>
                        <Divider
                            variant="middle"
                            orientation="vertical"
                            sx={{ backgroundColor: 'divider' }}
                            flexItem
                        />
                        <IconButton className="action-buttons">
                            <FileDownloadOutlined />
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
                                        <ExpandLess />
                                    ) : (
                                        <ExpandMore />
                                    )}
                                </IconButton>
                            </Stack>

                            {healthOfferPlan?.ProductFeatures.map((item) => (
                                <Collapse
                                    className="collapse-item"
                                    key={item.FeatureID}
                                    in={openMenus}
                                >
                                    <Stack className="plan-details">
                                        <IconButton className="customIconButton">
                                            <Check className="collapse-item" />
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
                            ))}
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

                            {healthOfferPlan?.ProductFeatures.map((item) => (
                                <Stack
                                    className="plan-details"
                                    key={item.FeatureID}
                                >
                                    <IconButton className="customIconButton">
                                        <Check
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
                            ))}

                            <Typography
                                variant="h6"
                                className="plan-desc-title"
                                gutterBottom
                            >
                                What&apos;s Not Covered
                            </Typography>

                            {healthOfferPlan?.ProductFeatures.map((item) => (
                                <Stack
                                    className="plan-details"
                                    key={item.FeatureID}
                                >
                                    <IconButton className="customIconButton">
                                        <Close className="collapse-item" />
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
                            ))}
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
                            {`PURCHASE AT ₹${healthOfferPlan?.modalPrem.toLocaleString()} / M`}
                        </Button>
                        <Typography className="footersubtitle">
                            {healthOfferPlan?.modalPrem !== undefined
                                ? `₹${(
                                      healthOfferPlan.modalPrem * 12
                                  ).toLocaleString()} / YEAR`
                                : ''}
                        </Typography>
                    </Stack>
                </Container>
            }
        </HealthPlanDetailsStyle>
    )
}

const HealthPlanDetailsStyle = styled(Box)(({ theme }) => ({
    background: theme.palette.background.paper,
    '.product-header-img': {
        alignItems: 'center',
        flexDirection: 'row',
        gap: theme.spacing(2),
    },
    '.customIconButton': {
        padding: theme.spacing(1),
        backgroundColor: theme.palette.info.main,
        borderRadius: '50%',
        color: theme.palette.common.white,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    '.collapse-item': {
        fontSize: theme.spacing(2),
    },
    '.action-buttons-container': {
        display: 'flex',
        flexDirection: 'row',
        borderRadius: theme.spacing(1),
        margin: theme.spacing(0, 2.5),
        backgroundColor: theme.palette.primary.dark,
        '.action-buttons': {
            flex: 1,
            color: theme.palette.common.white,
            borderRadius: theme.spacing(0),
        },
    },
    '.tabs': {
        marginTop: theme.spacing(),
        borderBottom: `2px solid ${theme.palette.common.white}`,
    },
    '.tab-panel': {
        padding: theme.spacing(0, 2.5),
    },
    '.product-feature-subtitle': {
        fontWeight: 700,
        lineHeight: '24px',
    },
    '.product-feature-description': {
        fontSize: theme.spacing(1.75),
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
        fontSize: theme.spacing(1.75),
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
    '.footer-container': {
        gap: theme.spacing(0.75),
        position: 'fixed',
        bottom: theme.spacing(0),
        left: theme.spacing(0),
        right: theme.spacing(0),
        backgroundColor: theme.palette.common.black,
        padding: theme.spacing(2),
        justifyContent: 'center',
        marginTop: theme.spacing(0),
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
