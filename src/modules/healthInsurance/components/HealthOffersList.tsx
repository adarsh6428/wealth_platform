import MoreVertIcon from '@mui/icons-material/MoreVert'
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
import { HealthProductCard } from 'src/utilities'

interface HealthOffersListProps {
    filteredOfferList: HealthProductCard[]
}

export const HealthOffersList: React.FC<HealthOffersListProps> = ({
    filteredOfferList,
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
                            `/${customerId}/health-insurance/health-plan-details?productID=${healthOffer.ProductID}`
                        )
                    }
                    className="feature-health-card"
                    key={healthOffer.SuggestionCode}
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

                        <MoreVertIcon />
                    </Stack>

                    <Grid container spacing={1} sx={{ marginTop: 2 }}>
                        <Grid xs={6} item>
                            <Typography className="card-features">
                                {
                                    healthOffer.ProductFeatures.find(
                                        (feature) => feature.FeatureID === '17'
                                    )?.LongDescription
                                }
                            </Typography>
                        </Grid>
                        <Grid xs={6} item>
                            <Typography className="card-features">
                                {`${
                                    healthOffer.ProductFeatures.find(
                                        (feature) =>
                                            feature.SubFeatureID === '26' &&
                                            feature.FeatureID === '20'
                                    )?.LongDescription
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
                            {`Sum Assured - ₹${healthOffer.FinalPremiumTable[0].MODAL_PREM.toLocaleString()}`}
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
                                    {`₹${healthOffer.FinalPremiumTable[0].MODAL_PREM.toLocaleString()} / M`}
                                </Typography>
                                <Typography
                                    sx={{
                                        fontSize: 11,
                                    }}
                                >
                                    {`₹${(
                                        healthOffer.FinalPremiumTable[0]
                                            .MODAL_PREM * 12
                                    ).toLocaleString()} / Y`}
                                </Typography>
                            </Stack>
                        </Button>
                    </Stack>
                </Card>
            ))}
        </>
    )
}
