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
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ICurrentSelectedProduct } from 'src/providers'
import {
    IFeatureList,
    IFinalPremium,
    IProductSuggestionsData,
    Nullable,
} from 'src/utilities'

export const OffersCard = ({
    data,
    setSelectedProductData,
    healthFeaturesPreferencesList,
}: {
    data: IProductSuggestionsData
    setSelectedProductData: React.Dispatch<
        React.SetStateAction<Nullable<ICurrentSelectedProduct>>
    >
    healthFeaturesPreferencesList: Nullable<IFeatureList[]>
}) => {
    const navigate = useNavigate()
    const { customerId } = useParams()
    // const { apiHealthData } = useHealthContext()
    // const updateHealthObject = useHealthApiValues()
    const maxItems = 4
    const limitedFeatures = data.features.slice(0, maxItems)
    const [searchParams] = useSearchParams()
    const currentInfo = encodeURIComponent(
        JSON.stringify(searchParams.get('serializeData'))
    )

    const premiumData: IFinalPremium[] = data.finalPremiumTable
    // console.log(premiumData)

    const handleProductSelection = () => {
        setSelectedProductData({
            productID: data.productID,
            suggestionCode: data.suggestionCode,
        })

        // const keysToHold = [
        //     '@PR_ID',
        //     '@IS_SINGLE_PRODUCT',
        //     '@IS_ALLTERM',
        //     '@PR_VARIANT',
        //     '@INPUT_MODE',
        // ]
        // const filteredPolicyDetails =
        //     apiHealthData?.PolicyDetails.slice().filter(
        //         (item) => !keysToHold.includes(item.key)
        //     )

        // const updatedPolicyDetails = [
        //     { key: '@PR_ID', value: data.productID.toString() },
        //     { key: '@IS_SINGLE_PRODUCT', value: 'Y' },
        //     { key: '@IS_ALLTERM', value: 'Y' },
        //     { key: '@PR_VARIANT', value: 'ACTIVE' },
        //     { key: '@INPUT_MODE', value: '5' },
        //     ...(!apiHealthData?.PolicyDetails?.find(
        //         (item) => item.key === '@PR_SA'
        //     )
        //         ? [{ key: '@PR_SA', value: data.sumAssured }]
        //         : []),
        //     ...(filteredPolicyDetails ?? ''),
        // ]

        // updateHealthObject('PolicyDetails', updatedPolicyDetails)

        navigate(
            `/${customerId}/health-insurance/health-plan-details?productID=${data.productID}&suggestionCode=${data.suggestionCode}&prVariant=${data.suggestionName}&sumAssured=${data.sumAssured}&serializeData=${currentInfo}`
        )
    }

    return (
        <OffersCardStyles key={data.productID}>
            <Stack className="card-title-block">
                {/* // TODO: Fix the rest of images */}
                <Stack gap={2} alignItems="center" flexDirection="row">
                    <Box
                        component="img"
                        src={`/assets/HealthLogos/${data.companyName}.png`}
                        sx={{
                            borderRadius: 2,
                            width: '100px',
                            height: '50px',
                            padding: '4px',
                            objectFit: 'contain',
                            backgroundColor: 'common.white',
                        }}
                    />

                    <Typography
                        variant="body1"
                        className="card-title-block-heading"
                    >
                        {`${data.productName} - ${data.suggestionName}`}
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
                            {`₹${premiumData.find((item) => item.Keyword === 'BASE_PREM')?.Value.toLocaleString()} / M`}
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                fontSize: 11,
                            }}
                        >
                            {`₹${((premiumData.find((item) => item.Keyword === 'BASE_PREM')?.Value ?? 0) * 12).toLocaleString()} / Y`}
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
