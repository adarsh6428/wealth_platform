import { InfoOutlined } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Container,
    Divider,
    FormControlLabel,
    IconButton,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { useHealthContext } from 'src/providers'
import { PlanDetailsHeader, Riders } from '.'
import { HealthHeader } from '../Common'

export const CustomiseHealthPlan = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { customerId } = useParams()
    const { isDesktop } = useViewPort()
    const { apiHealthData, selectedProductData } = useHealthContext()

    // const selectedCoverType =
    //     apiHealthData?.PolicyDetails.find(
    //         (item) => item.key === '@COVERAGETYPE'
    //     )?.value || ''

    // TODO: To update the Customise health plan options
    // const location = useLocation()
    // const searchParams = new URLSearchParams(location.search)
    // const productID = searchParams.get('productID')

    // const { healthProductSuggestion } = useHealthApiRequest()
    // const healthOfferPlan = healthProductSuggestion.find(
    //     (item) => item.ProductID.toString() === productID
    // )

    // TODO: Update the component
    const DividerElement = () => (
        <Divider
            sx={{
                background: theme.palette.divider,
                marginTop: '15px',
                marginBottom: '15px',
            }}
        />
    )

    return (
        <HealthCashlessHospitalStyle>
            <HealthHeader customTitle="Customise Plan" />
            <Container
                sx={{
                    marginBottom: isDesktop ? 0 : 10,
                }}
            >
                <Box>
                    <Stack className="page-title-block">
                        <Box
                            className="img-filler"
                            component="img"
                            src="https://picsum.photos/100/50"
                        />

                        <Typography variant="h6" flex={1}>
                            Family Health Protector
                        </Typography>
                    </Stack>

                    <PlanDetailsHeader
                        // TODO: to pass custom data for years
                        // TODO: Fix UI overflow
                        // TODO: Send the selected plan name
                        sumAssuredPlan={selectedProductData?.sumAssured ?? ''}
                    />

                    <Riders ridersList={selectedProductData?.riders ?? []} />

                    <Card className="customise-plan-card">
                        <Typography
                            // TODO: Work on add ons
                            variant="h4"
                            className="customise-plan-card-title"
                        >
                            Add-ons
                        </Typography>

                        <Stack className="button-grid">
                            {/* {healthOfferPlan?.AddOns.map((addon) => (
                                <Button
                                    color="info"
                                    key={addon}
                                    variant="contained"
                                >
                                    {addon}
                                </Button>
                            ))} */}
                            {/* <Chip
                                label="Personal Accident"
                                sx={{ fontSize: '16px', height: '40px' }}
                                color="info"
                            />
                            <Chip
                                label="Critical Illness"
                                sx={{ fontSize: '16px', height: '40px' }}
                                color="primary"
                            /> */}
                            <Button color="info" variant="contained">
                                Personal Accident
                            </Button>
                            <Button
                                variant="contained"
                                sx={{
                                    backgroundColor: 'common.lightThemeBlue',
                                }}
                            >
                                Critical Illness
                            </Button>
                        </Stack>

                        <DividerElement />

                        <Box>
                            <Stack className="card-checkbox-grid">
                                <FormControlLabel
                                    control={<Checkbox color="secondary" />}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                    }}
                                    label=""
                                />
                                <Typography className="price-text">
                                    +995 / Y
                                </Typography>
                            </Stack>

                            {/* // TODO: Use proper img for health Product */}
                            <Box
                                component="img"
                                src="https://picsum.photos/100/50"
                                sx={{
                                    marginTop: '8px',
                                    borderRadius: 1,
                                }}
                            />

                            <Typography
                                fontWeight={700}
                                sx={{ marginTop: '20px' }}
                            >
                                Supra Super Topup (I)
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ marginTop: '5px' }}
                            >
                                Get an additional 100% of base sum-insured on
                                same claim, in single hospitalisation after
                                exhaustion of base sum insured
                            </Typography>
                        </Box>

                        <DividerElement />

                        <Box>
                            <Stack className="card-checkbox-grid">
                                <FormControlLabel
                                    control={<Checkbox color="secondary" />}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                    }}
                                    label=""
                                />
                                <Typography className="price-text">
                                    +995 / Y
                                </Typography>
                            </Stack>

                            <Typography variant="h6">
                                Health Recharge
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ marginTop: '5px' }}
                            >
                                Get an additional 100% of base sum-insured on
                                same claim, in single hospitalisation after
                                exhaustion of base sum insured
                            </Typography>
                        </Box>

                        <DividerElement />

                        <Box>
                            <Stack className="card-checkbox-grid">
                                <FormControlLabel
                                    control={<Checkbox color="secondary" />}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: 'common.white',
                                        },
                                    }}
                                    label=""
                                />
                                <Typography className="price-text">
                                    +995 / Y
                                </Typography>
                            </Stack>

                            <Typography variant="body1" fontWeight={700}>
                                Super Mediclaim - Cancer Indemnity
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ marginTop: '5px' }}
                            >
                                Get health checkup and vaccination cover
                            </Typography>
                        </Box>
                    </Card>
                </Box>

                <Stack className="footer-container">
                    <IconButton
                        onClick={() =>
                            navigate(
                                `/${customerId}/health-insurance/premium-breakup`
                            )
                        }
                        sx={{
                            padding: 0,
                        }}
                    >
                        <InfoOutlined />
                    </IconButton>
                    <Box sx={{ flex: 1 }}>
                        <Stack className="footer-text">
                            <Typography variant="body2">₹13,403 / M</Typography>
                            <Typography variant="body2" fontSize="11px">
                                (inc.taxes)
                            </Typography>
                        </Stack>
                        <Typography variant="body2" fontSize="11px">
                            Payable Premium
                        </Typography>
                    </Box>
                    <Button
                        variant="contained"
                        color="info"
                        onClick={() => navigate('/')}
                    >
                        Gen. Quote
                    </Button>
                </Stack>
            </Container>
        </HealthCashlessHospitalStyle>
    )
}

const HealthCashlessHospitalStyle = styled(Stack)(({ theme }) => ({
    '.customise-plan-card': {
        borderRadius: theme.spacing(2.25),
        padding: theme.spacing(2),
        marginTop: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
    },
    '.customise-plan-card-title': {
        fontSize: theme.spacing(3),
        fontWeight: '700',
        lineHeight: '34px',
    },
    '.plan-term-container': {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        textAlign: 'center',
        padding: theme.spacing(1.5),
        marginTop: theme.spacing(1),
        borderRadius: theme.spacing(1),
        backgroundColor: theme.palette.primary.dark,
    },
    '.price-text': {
        fontSize: '11px',
        fontWeight: '700',
        padding: theme.spacing(0.5),
        background: theme.palette.common.greenWarm,
        borderRadius: theme.spacing(0.5),
    },
    '.footer-container': {
        gap: theme.spacing(1),
        position: 'fixed',
        bottom: theme.spacing(0),
        left: theme.spacing(0),
        right: theme.spacing(0),
        backgroundColor: theme.palette.common.black,
        padding: theme.spacing(2),
        justifyContent: 'center',
        marginTop: theme.spacing(0),
        alignItems: 'center',
        flexDirection: 'row',
        [theme.breakpoints.up('md')]: {
            position: 'relative',
            backgroundColor: 'none',
            justifyContent: 'flex-end',
        },
        '& .footer-text': {
            gap: theme.spacing(1),
            flexDirection: 'row',
            alignItems: 'flex-end',
        },
    },
    '.page-title-block': {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        gap: theme.spacing(2),
        marginTop: theme.spacing(2),
        '& .img-filler': {
            width: 100,
            height: 50,
            background: theme.palette.common.black,
            borderRadius: theme.spacing(1),
        },
    },
    '.card-checkbox-grid': {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    '.button-grid': {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginTop: theme.spacing(2),
        width: '100%',
        gap: theme.spacing(1),
        overflowX: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
            display: 'none',
        },
        '&-ms-overflow-style:': {
            display: 'none',
        },
        '& button': {
            flex: 'none',
            padding: theme.spacing(1.25, 2.5),
            fontSize: theme.spacing(1.75),
            '&:hover': {
                background: theme.palette.background.default,
            },
        },
    },
}))
