import {
    Box,
    Button,
    Card,
    Grid,
    Stack,
    Typography,
    styled,
} from '@mui/material'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
    IFeatureList,
    IFinalPremium,
    IProductSuggestionsData,
    Nullable,
} from 'src/utilities'

export const OffersCard = ({
    data,
    healthFeaturesPreferencesList,
    handleUpdateProductRecommendation,
}: {
    data: IProductSuggestionsData
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
    handleUpdateProductRecommendation: (productId: string) => void
}) => {
    const navigate = useNavigate()
    const { customerId, insuranceType } = useParams()
    const maxItems = 4 // for features show
    const limitedFeatures = data.features?.slice(0, maxItems)
    const [searchParams] = useSearchParams()
    const insurerData = searchParams.get('insurerData') ?? ''
    const coverType = searchParams.get('coverType') ?? ''
    const diseases = searchParams.get('diseases') ?? ''

    const premiumData: IFinalPremium[] = data.finalPremiumTable
    const basePrem =
        premiumData.find((item) => item.Key === 'BASE_PREM')?.Value ?? 0

    const handleProductSelection = () => {
        handleUpdateProductRecommendation(data.productID.toString())

        const params = new URLSearchParams({
            productID: data.productID.toString(),
            suggestionCode: data.suggestionCode,
            ...(data.suggestionName && { prVariant: data.suggestionName }),
            sumAssured: data.sumAssured,
            insuranceType: insuranceType ?? '',
            diseases,
            coverType,
            insurerData,
        })
        navigate(
            `/${customerId}/health-insurance/health-plan-details?${params.toString()}`
        )
    }

    return (
        <OffersCardStyles key={data.productID}>
            <Stack className="card-title-block">
                <Stack gap={2} alignItems="center" flexDirection="row">
                    <Box
                        component="img"
                        srcSet={`/assets/company-logos/${data.companyId}.png, /assets/images/logo.svg`}
                        sx={{
                            borderRadius: 2,
                            width: '100px',
                            height: '50px',
                            padding: '4px',
                            objectFit: 'contain',
                            backgroundColor: 'common.white',
                        }}
                        alt={data.productName}
                    />

                    <Typography
                        variant="body1"
                        className="card-title-block-heading"
                    >
                        {data.suggestionName.length > 0
                            ? `${data.productName} - ${data.suggestionName}`
                            : data.productName}
                    </Typography>
                </Stack>

                {/* <IconButton>
                    <MoreVert />
                </IconButton> */}
            </Stack>

            <Grid container spacing={1} sx={{ marginTop: 2 }}>
                {limitedFeatures?.map((item) => (
                    <Grid key={item} item xs={6} className="card-features">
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
                    handleProductSelection()
                }}
            >
                <Button className="sum-assured-btn">
                    {`Sum Assured - ₹${parseInt(data.sumAssured, 10).toLocaleString('en-IN')}`}
                </Button>
                <Button variant="outlined" className="premium-info-btn">
                    <Stack className="text-cont">
                        <Typography variant="body2" fontWeight={700}>
                            {`₹${basePrem.toLocaleString()}/-`}
                        </Typography>
                        {/* <Typography
                            variant="body2"
                            sx={{
                                fontSize: 11,
                            }}
                        >
                            {`₹${((premiumData.find((item) => item.Keyword === 'BASE_PREM')?.Value ?? 0) * 12).toLocaleString()} / Y`}
                        </Typography> */}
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
            lineHeight: 2,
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
