import { MoreVert } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Grid,
    IconButton,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import {
    FinalPremium,
    IFeatureList,
    Nullable,
    ProductSuggestionsData,
} from 'src/utilities'

export const OffersCard = ({
    data,
    setSelectedProductData,
    healthFeaturesPreferencesList,
}: {
    data: ProductSuggestionsData
    setSelectedProductData: React.Dispatch<
        React.SetStateAction<Nullable<ProductSuggestionsData>>
    >
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
}) => {
    const navigate = useNavigate()
    const { customerId } = useParams()
    const maxItems = 4
    const limitedFeatures = data.features.slice(0, maxItems)

    const premiumData: FinalPremium[] = JSON.parse(data.finalPremiumTable)
    // console.log(premiumData)
    console.log(healthFeaturesPreferencesList)

    return (
        <OffersCardStyles key={data.productID}>
            <Stack className="card-title-block">
                {/* // TODO: Fix the img */}
                <Stack gap={2} alignItems="center" flexDirection="row">
                    <Box
                        component="img"
                        src="https://picsum.photos/100/50"
                        sx={{ borderRadius: 2 }}
                    />

                    <Typography
                        variant="body1"
                        className="card-title-block-heading"
                    >
                        {data.productName}
                    </Typography>
                </Stack>

                <IconButton>
                    {/* // TODO: What's on clicking this? */}
                    <MoreVert />
                </IconButton>
            </Stack>

            <Grid container spacing={1} sx={{ marginTop: 2 }}>
                {limitedFeatures.map((item) => (
                    <Grid key={item} item xs={6} className="card-features">
                        {/* // TODO: No data on PAC feature on the feature list */}
                        {
                            healthFeaturesPreferencesList?.find(
                                (featureItem) =>
                                    featureItem.featureCode === item
                            )?.featureName
                        }
                    </Grid>
                ))}
            </Grid>

            <Stack
                className="card-buttons-container"
                onClick={() => {
                    setSelectedProductData(data)
                    navigate(
                        `/${customerId}/health-insurance/health-plan-details?suggestionCode=${data.suggestionCode}`
                    )
                }}
            >
                <Button className="sum-assured-btn">
                    {/* // TODO: Add the sum assured */}
                    Sum Assured - ₹
                </Button>
                <Button variant="outlined" className="premium-info-btn">
                    <Stack className="text-cont">
                        <Typography variant="body2" fontWeight={700}>
                            {/*
                             //  TODO: Confirm BASE_PREM correctness
                             */}
                            {`₹${premiumData[0].BASE_PREM.toLocaleString()} / M`}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                fontSize: 11,
                            }}
                        >
                            {`₹${(premiumData[0].BASE_PREM * 12).toLocaleString()} / Y`}
                        </Typography>
                    </Stack>
                </Button>
            </Stack>
        </OffersCardStyles>
    )
}

const OffersCardStyles = styled(Card)(({ theme }) => ({
    borderRadius: theme.spacing(2),
    padding: theme.spacing(2),
    marginTop: theme.spacing(2),
    '.card-title-block': {
        alignItems: 'center',
        flexDirection: 'row',
        gap: theme.spacing(2),
        justifyContent: 'space-between',
        '.card-title-block-heading': {
            fontSize: theme.spacing(2),
            lineHeight: 1.5,
            fontWeight: 700,
            flex: 1,
        },
    },
    '.card-features': {
        fontSize: theme.spacing(1.75),
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
    },
    '.card-buttons-container': {
        gap: theme.spacing(1.5),
        marginTop: theme.spacing(3),
        '& .sum-assured-btn': {
            fontSize: '11px',
            borderRadius: theme.spacing(6),
            color: theme.palette.common.white,
            backgroundColor: theme.palette.primary.dark,
        },
        '& .premium-info-btn': {
            borderRadius: theme.spacing(2),
            fontWeight: '700',
            color: theme.palette.common.white,
            '& .text-cont': {
                alignItems: 'center',
                gap: 0.25,
            },
        },
    },
}))
