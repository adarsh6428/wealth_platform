import { MoreVert } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Grid,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'

interface IProductInfo {
    ProductName: string
    ShortForm: string
    ProductId: number
    RiderId: number
    CoverageType: string
    CalculationType: string
}

export const HealthOffersList = ({
    filteredOfferList,
}: {
    filteredOfferList: IProductInfo[]
}) => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { customerId } = useParams()

    return (
        <>
            {filteredOfferList.map((healthOffer) => (
                <Card
                    onClick={() =>
                        navigate(
                            `/${customerId}/health-insurance/health-plan-details?productID=${healthOffer.ProductId}`
                        )
                    }
                    className="feature-health-card"
                    key={healthOffer.ProductId}
                >
                    <Stack className="card-title-block">
                        <Box
                            component="img"
                            src="https://picsum.photos/100/50"
                            sx={{ borderRadius: 2 }}
                        />

                        <Typography
                            variant="body1"
                            className="card-title-block-heading"
                        >
                            {healthOffer.ProductName}
                        </Typography>

                        <MoreVert />
                    </Stack>

                    <Grid container spacing={1} sx={{ marginTop: 2 }}>
                        <Grid xs={6} item>
                            <Typography className="card-features">
                                {healthOffer.ShortForm}
                            </Typography>
                        </Grid>
                        <Grid xs={6} item>
                            <Typography className="card-features">
                                {`${
                                    healthOffer.CoverageType
                                    // healthOffer.ProductFeatures.find(
                                    //     (feature) =>
                                    //         feature.SubFeatureID === '26' &&
                                    //         feature.FeatureID === '20'
                                    // )?.LongDescription
                                } Waiting Period`}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Stack className="card-buttons-container">
                        <Button
                            variant="outlined"
                            sx={{
                                borderRadius: 2,
                                fontSize: '11px',
                                fontWeight: '700',
                                color: theme.palette.common.white,
                            }}
                        >
                            {`Sum Assured - ₹${healthOffer.RiderId}`}
                        </Button>
                        <Button
                            sx={{
                                borderRadius: 6,
                                color: theme.palette.common.white,
                                background: '#1B4753',
                            }}
                        >
                            <Stack
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    flexDirection: 'coloum',
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        fontWeight: 700,
                                        lineHeight: '24px',
                                    }}
                                >
                                    {`₹${healthOffer.ProductId} / M`}
                                </Typography>
                                <Typography
                                    sx={{
                                        fontSize: 11,
                                    }}
                                >
                                    {`₹${healthOffer.ProductName} / Y`}
                                </Typography>
                            </Stack>
                        </Button>
                    </Stack>
                </Card>
            ))}
        </>
    )
}
