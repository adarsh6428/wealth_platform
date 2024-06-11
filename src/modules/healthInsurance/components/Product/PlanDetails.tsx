import { FileDownloadOutlined, Share, Slideshow } from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import {
    Box,
    Button,
    Container,
    Divider,
    Grid,
    IconButton,
    Stack,
    Tab,
    Typography,
    styled,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useCustomerContext, useHealthContext } from 'src/providers'
import { CoverageList } from '.'
import { brochureMapping } from '../../health.constants'
import { HealthHeader } from '../Common'
import { CashlessHospital } from './CashlessHospitals'
import { TopFeatures } from './Features'

// const DrawCustom = ({
//     open,
//     setOpen,
// }: {
//     open: boolean
//     setOpen: React.Dispatch<SetStateAction<boolean>>
// }) => (
//     <Dialog
//         open={open}
//         onClose={() => setOpen(false)}
//         // anchor="right"
//         fullScreen
//         PaperProps={{
//             sx: {
//                 width: '100%',
//                 maxWidth: '900px',
//                 backgroundColor: 'common.black',
//             },
//         }}
//     >
//         <CustomiseHealthPlan />
//     </Dialog>
// )

export const HealthPlanDetails = () => {
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { customerData } = useCustomerContext()
    const [searchParams] = useSearchParams()
    const [isPlanDetailsTabIndex, setIsPlanDetailsTabIndex] =
        useState<string>('0')
    const { selectedProductData, healthFeaturesPreferencesList } =
        useHealthContext()

    // const [open, setOpen] = useState<boolean>(false)

    const handlePlanTabChange = (
        event: React.SyntheticEvent,
        newValue: string
    ) => {
        setIsPlanDetailsTabIndex(newValue)
    }

    const planBasePremium = selectedProductData?.finalPremiumTable

    const featuresList = selectedProductData?.features

    // TODO: Check the coverage list
    const coverageList = selectedProductData?.features

    // TODO: Integrate the ProductInput API

    return (
        <HealthPlanDetailsStyle>
            <HealthHeader
                customTitle="Plan Details"
                customSubTitle={`${customerData?.firstName}'s Health Coverage`}
                secondary={<Share />}
                // TODO: What's on Share icon?
            />
            {/* // TODO: Fix the ternary condition, if we have new product suggestion api
             */}
            {/* {customProductSuggestion.isLoading ? (
                <Box className="loader">
                    <CircularProgress
                        sx={{
                            color: theme.palette.common.white,
                        }}
                    />
                </Box>
            ) : ( */}
            <Container sx={{ px: 0 }}>
                <Box sx={{ padding: 2.5 }}>
                    <Stack className="product-header-img">
                        <Box
                            component="img"
                            src={`/assets/HealthLogos/${selectedProductData?.companyName}.png`}
                            sx={{
                                borderRadius: 2,
                                width: '100px',
                                height: '50px',
                                objectFit: 'contain',
                                padding: '4px',
                                backgroundColor: 'common.white',
                            }}
                        />

                        <Typography variant="h6" flex={1}>
                            {`${selectedProductData?.productName} - ${selectedProductData?.suggestionName}`}
                        </Typography>
                    </Stack>

                    <Grid container spacing={1} sx={{ marginTop: 2 }}>
                        {/* // TODO: Loop the features */}
                        <Grid item xs={12} component="div">
                            <Typography variant="body2" sx={{ opacity: '0.8' }}>
                                Room Rent Limit
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ fontWeight: 700 }}
                            >
                                {/* // TODO: Integrate the data */}
                                {/* {healthOfferPlan.coPay} */}
                            </Typography>
                        </Grid>

                        <Grid item xs={6} component="div">
                            <Typography variant="body2" sx={{ opacity: '0.8' }}>
                                No Claim Bonus
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ fontWeight: 700 }}
                            >
                                {/* {healthOfferPlan.waitingPeriod} */}
                            </Typography>
                        </Grid>
                        <Grid item xs={6} component="div">
                            <Typography variant="body2" sx={{ opacity: '0.8' }}>
                                Waiting Period
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ fontWeight: 700 }}
                            >
                                {/* {healthOfferPlan.waitingPeriod} */}
                            </Typography>
                        </Grid>
                        <Grid item xs={6} component="div">
                            <Typography variant="body2" sx={{ opacity: '0.8' }}>
                                Co-Pay
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ fontWeight: 700 }}
                            >
                                {/* {healthOfferPlan.waitingPeriod} */}
                            </Typography>
                        </Grid>
                        <Grid item xs={6} component="div">
                            <Typography variant="body2" sx={{ opacity: '0.8' }}>
                                Sum Assured
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ fontWeight: 700 }}
                            >
                                {`₹${parseInt(selectedProductData?.sumAssured ?? '', 10).toLocaleString('en-IN')}`}
                            </Typography>
                        </Grid>
                    </Grid>
                </Box>

                <Stack className="action-buttons-container">
                    <IconButton className="action-buttons">
                        {/* // TODO: Integrate the video of product */}
                        <Slideshow />
                    </IconButton>
                    <Divider
                        variant="middle"
                        orientation="vertical"
                        sx={{ backgroundColor: 'divider' }}
                        flexItem
                    />
                    <IconButton
                        className="action-buttons"
                        component="a"
                        href={`/assets/HealthBrochure/${brochureMapping[(selectedProductData?.productID?.toString() as keyof typeof brochureMapping) ?? '10001']}.pdf`}
                        download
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
                                featuresList={featuresList}
                                healthFeaturesPreferencesList={
                                    healthFeaturesPreferencesList
                                }
                            />
                        </TabPanel>
                        <TabPanel value="1">
                            <CoverageList
                                coverageList={coverageList}
                                healthFeaturesPreferencesList={
                                    healthFeaturesPreferencesList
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
                        onClick={
                            // () => setOpen(true)
                            () =>
                                navigate(
                                    `/${customerId}/health-insurance/customise-health-plan?productId=${selectedProductData?.productID ?? ''}`
                                )
                        }
                    >
                        PURCHASE
                        {/* {`Purchase at ₹${planBasePremium?.[0]?.BASE_PREM.toLocaleString()} / M`} */}
                    </Button>
                    {/* <Typography variant="body2" className="footersubtitle">
                        {`₹${((planBasePremium?.[0]?.BASE_PREM ?? 0) * 12).toLocaleString()} / Y`}
                    </Typography> */}
                </Stack>

                {/* <DrawCustom open={open} setOpen={setOpen} /> */}
            </Container>
            {/* )} */}
        </HealthPlanDetailsStyle>
    )
}

const HealthPlanDetailsStyle = styled(Box)(({ theme }) => ({
    // background: theme.palette.background.paper,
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
        // marginTop: theme.spacing(3),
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
