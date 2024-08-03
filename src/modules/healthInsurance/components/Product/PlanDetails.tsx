import { FileDownloadOutlined, Slideshow } from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Button,
    CircularProgress,
    Container,
    Divider,
    Grid,
    IconButton,
    Stack,
    Tab,
    Typography,
    styled,
} from '@mui/material'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useCustomerContext } from 'src/providers'
import { brochureMapping } from '../../health.constants'
import { usePlanDetails } from '../../hooks'
import { HealthHeader } from '../Common'
import { CashlessHospital } from './CashlessHospitals'
import { CoverageList } from './CoverageList'
import { TopFeatures } from './Features'

export const HealthPlanDetails = () => {
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { customerData } = useCustomerContext()
    const [searchParams] = useSearchParams()
    const productId = searchParams.get('productID') ?? ''
    const suggestionCode = searchParams.get('suggestionCode') ?? ''
    const prVariant = searchParams.get('prVariant')
    const sumAssured = searchParams.get('sumAssured') ?? ''
    const insurerData = searchParams.get('insurerData') ?? ''
    const diseases = searchParams.get('diseases') ?? ''
    const coverType = searchParams.get('coverType') ?? ''

    const insuranceType = searchParams.get('insuranceType') ?? ''

    const {
        basePremium,
        mainProduct,
        topFeatures,
        isApiLoading,
        topSummaryData,
        topFeaturesList,
        coveredFeatureList,
        handlePlanTabChange,
        notCoveredFeatureList,
        isPlanDetailsTabIndex,
        valueAddedFeaturesList,
        additionalFeaturesList,
    } = usePlanDetails()

    return (
        <HealthPlanDetailsStyle>
            <HealthHeader
                customTitle="Plan Details"
                customSubTitle={`${customerData?.firstName}'s Health Coverage`}
                // secondary={<Share />}
            />
            {isApiLoading ? (
                <Box className="loader">
                    <CircularProgress
                        sx={{
                            color: 'common.white',
                        }}
                    />
                </Box>
            ) : (
                <Container sx={{ px: 0 }}>
                    <Box sx={{ padding: 2.5 }}>
                        <Stack className="product-header-img">
                            {mainProduct?.companyId && (
                                <Box
                                    component="img"
                                    src={`/assets/company-logos/${mainProduct?.companyId}.png`}
                                    alt={mainProduct?.productName}
                                    sx={{
                                        borderRadius: 2,
                                        width: '100px',
                                        height: '50px',
                                        objectFit: 'contain',
                                        padding: '4px',
                                        backgroundColor: 'common.white',
                                    }}
                                />
                            )}

                            <Typography variant="h6" flex={1}>
                                {(mainProduct?.suggestionName.length ?? 0) > 0
                                    ? `${mainProduct?.productName} - ${mainProduct?.suggestionName}`
                                    : mainProduct?.productName}
                            </Typography>
                        </Stack>

                        <Grid container spacing={1} sx={{ marginTop: 2 }}>
                            {topFeatures.map((feature) => (
                                <Grid
                                    item
                                    xs={feature === 'Room Rent Limit' ? 12 : 6}
                                    key={feature}
                                    component="div"
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{ opacity: '0.8' }}
                                    >
                                        {feature}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ fontWeight: 700 }}
                                    >
                                        {feature === 'Sum Assured'
                                            ? `₹${parseInt(mainProduct?.sumAssured ?? '', 10).toLocaleString('en-IN')}`
                                            : topSummaryData.find(
                                                  (item) =>
                                                      item.FeaturesName ===
                                                      feature
                                              )?.Description ?? '-'}
                                    </Typography>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>

                    <Stack className="action-buttons-container">
                        <IconButton
                            className="action-buttons"
                            aria-label="Play Video"
                        >
                            {/* // TODO: Integrate the video of product */}
                            <Slideshow />
                        </IconButton>
                        <Divider
                            variant="middle"
                            orientation="vertical"
                            sx={{ backgroundColor: 'divider' }}
                            flexItem
                        />
                        {/* // TODO: Integrate all plans PDFs */}
                        <IconButton
                            className="action-buttons"
                            component="a"
                            href={`/assets/HealthBrochure/${brochureMapping[(mainProduct?.productID?.toString() as keyof typeof brochureMapping) ?? '10001']}.pdf`}
                            download
                            aria-label="Download Brochure"
                        >
                            <FileDownloadOutlined />
                        </IconButton>
                    </Stack>

                    <Box className="floating-box">
                        <TabContext value={isPlanDetailsTabIndex}>
                            <TabList
                                onChange={handlePlanTabChange}
                                TabIndicatorProps={{}}
                                className="tabs"
                                variant="scrollable"
                                scrollButtons={false}
                                textColor="secondary"
                                indicatorColor="secondary"
                            >
                                <Tab
                                    label="Features"
                                    sx={{
                                        fontWeight:
                                            isPlanDetailsTabIndex !== '0'
                                                ? '400'
                                                : '700',
                                    }}
                                    value="0"
                                    className="tab"
                                />
                                <Tab
                                    label="Coverages"
                                    sx={{
                                        fontWeight:
                                            isPlanDetailsTabIndex !== '1'
                                                ? '400'
                                                : '700',
                                    }}
                                    value="1"
                                    className="tab"
                                />
                                <Tab
                                    label="Cashless Hospitals"
                                    sx={{
                                        fontWeight:
                                            isPlanDetailsTabIndex !== '2'
                                                ? '400'
                                                : '700',
                                    }}
                                    value="2"
                                    className="tab"
                                />
                            </TabList>
                            <TabPanel value="0">
                                <TopFeatures
                                    topFeaturesList={topFeaturesList}
                                    additionalFeaturesList={
                                        additionalFeaturesList
                                    }
                                    valueAddedFeaturesList={
                                        valueAddedFeaturesList
                                    }
                                />
                            </TabPanel>
                            <TabPanel value="1">
                                <CoverageList
                                    coveredFeatureList={coveredFeatureList}
                                    notCoveredFeatureList={
                                        notCoveredFeatureList
                                    }
                                />
                            </TabPanel>
                            <TabPanel value="2">
                                <CashlessHospital />
                            </TabPanel>
                        </TabContext>
                    </Box>

                    <Stack className="footer-container">
                        <Button
                            sx={{ flex: 1 }}
                            variant="contained"
                            color="info"
                            onClick={() => {
                                const params = new URLSearchParams({
                                    productID: productId.toString(),
                                    suggestionCode,
                                    ...(prVariant && { prVariant }),
                                    sumAssured,
                                    insuranceType,
                                    diseases,
                                    coverType,
                                    insurerData,
                                })

                                navigate(
                                    `/${customerId}/health-insurance/customise-health-plan?${params.toString()}`
                                )
                            }}
                        >
                            {`Purchase at ₹${(basePremium?.Value ?? 0).toLocaleString('en-IN').toLocaleString()}/-`}
                        </Button>
                        {/* <Typography variant="body2" className="footersubtitle">
                            {`₹${((basePremium?.Value ?? 0) * 12).toLocaleString('en-IN')} / Y`}
                        </Typography> */}
                    </Stack>
                </Container>
            )}
        </HealthPlanDetailsStyle>
    )
}

const HealthPlanDetailsStyle = styled(Box)(({ theme }) => ({
    '.loader': {
        textAlign: 'center',
        padding: theme.spacing(2, 0),
    },
    '.product-header-img': {
        alignItems: 'center',
        flexDirection: 'row',
        gap: theme.spacing(2),
    },
    '.list-check-item': {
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
        flexDirection: 'row',
        borderRadius: theme.spacing(1),
        margin: theme.spacing(0, 2.5),
        backgroundColor: theme.palette.primary.dark,
        marginBottom: theme.spacing(1),
        '.action-buttons': {
            flex: 1,
            color: theme.palette.common.white,
            borderRadius: theme.spacing(0),
        },
    },
    '.tabs': {
        borderBottom: `1px solid ${theme.palette.common.white}`,
        position: 'sticky',
        backgroundColor: theme.palette.background.default,
        top: '66px',
        zIndex: '1000',
        '& .tab': {
            fontSize: theme.spacing(1.75),
            color: theme.palette.common.white,
        },
        '& .MuiTabs-indicator': {
            height: '3px',
        },
    },
    '.product-feature-subtitle': {
        fontWeight: 700,
    },
    '.product-feature-description': {
        fontSize: theme.spacing(1.75),
        fontWeight: 400,
    },
    '.collapsible-feature-title': {
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        gap: theme.spacing(2),
    },
    '.plan-details': {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: theme.spacing(2),
    },
    '.plan-desc-title': {
        fontSize: theme.spacing(2.5),
        fontWeight: '700',
    },
    '.floating-box': {
        paddingBottom: '100px',
        [theme.breakpoints.up('md')]: {
            paddingBottom: '0',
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
        '& .footersubtitle': {
            fontSize: '11px',
            fontWeight: 700,
            textTransform: 'uppercase',
        },
    },
}))
