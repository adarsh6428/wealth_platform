import { MoreVert } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Divider,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { Fragment, useCallback } from 'react'
import { useMutation } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { useCountryContext, useLoginStore } from 'src/providers'
import { ILifeInsuranceOffer } from '../lifeInsurance.type'

interface IInsurancePlanCardProps {
    product: ILifeInsuranceOffer
    productRecommendationId: number
}
interface IProductSuggestionLog {
    productSuggestionLogId: number
    selectedProductId: string
    updateby: string
}

export const InsurancePlanCard = ({
    product,
    productRecommendationId,
}: IInsurancePlanCardProps) => {
    const [searchParams, setSearchParams] = useSearchParams()
    const { loggedInData: userLoggedInData } = useLoginStore()

    const updateProductSuggestionsLog = useMutation(
        ['updateProductSuggestionLog'],
        (values: IProductSuggestionLog) =>
            authAxios.put(getApiUrl('updateProductSuggestionLog'), values)
    )

    const updateParams = useCallback(() => {
        const np = new URLSearchParams(searchParams)
        np.set('productId', product.productId.toString())
        setSearchParams(np)

        updateProductSuggestionsLog.mutate({
            productSuggestionLogId: productRecommendationId ?? 0,
            selectedProductId: product.productId.toString(),
            updateby: userLoggedInData?.userid ?? '',
        })
    }, [
        product.productId,
        productRecommendationId,
        searchParams,
        setSearchParams,
        updateProductSuggestionsLog,
        userLoggedInData?.userid,
    ])
    const { symbol } = useCountryContext()

    return (
        <Card
            sx={{
                display: 'flex',
                flexDirection: 'column',
                padding: 2,
                borderRadius: 6,
                gap: 2,
            }}
        >
            <Stack direction="row" justifyContent="space-between">
                <Stack direction="row" gap={1.5}>
                    <Box
                        component="img"
                        srcSet={`/assets/company-logos/${product.companyID}.png, /assets/images/logo.svg`}
                        height={50}
                        width={50}
                        sx={{ objectFit: 'contain', objectPosition: 'center' }}
                        bgcolor="common.white"
                        borderRadius={3}
                    />
                    <Typography variant="h6">{product.productName}</Typography>
                </Stack>
                <IconButton>
                    <MoreVert />
                </IconButton>
            </Stack>
            <Stack direction="row" gap={1} className="chip-container">
                {['Trending', 'Waiver of Premium on Disability'].map(
                    (tag, index) => (
                        <Fragment key={tag}>
                            {index !== 0 && <Divider orientation="vertical" />}
                            <Typography
                                variant="body2"
                                fontSize={11}
                                color="common.lightgrey"
                            >
                                {tag}
                            </Typography>
                        </Fragment>
                    )
                )}
            </Stack>
            <Stack direction="row" justifyContent="space-between">
                <Stack>
                    <Typography
                        variant="body2"
                        fontSize={11}
                        color="common.lightgrey"
                    >
                        Claim Settled
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                        {product.claimSettlment}%
                    </Typography>
                </Stack>
                <Stack>
                    <Typography
                        variant="body2"
                        fontSize={11}
                        color="common.lightgrey"
                    >
                        Premium Paying Term
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                        {product.premiumPaymentTerm} Years
                    </Typography>
                </Stack>
                <Stack>
                    <Typography
                        variant="body2"
                        fontSize={11}
                        color="common.lightgrey"
                    >
                        Max Tenure Limit
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                        {product.policyTerm} Years
                    </Typography>
                </Stack>
            </Stack>
            <Button variant="contained" color="info" onClick={updateParams}>
                {symbol}
                {Math.ceil((product.modalPremium ?? 0) / 12)}
            </Button>
        </Card>
    )
}
