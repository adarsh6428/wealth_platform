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
import { useSearchParams } from 'react-router-dom'
import { useCountryContext } from 'src/providers'
import { ILifeInsuranceOffer } from '../lifeInsurance.type'

interface IInsurancePlanCardProps {
    policy: ILifeInsuranceOffer
}

export const InsurancePlanCard = ({ policy }: IInsurancePlanCardProps) => {
    const [searchParams, setSearchParams] = useSearchParams()
    const updateParams = useCallback(() => {
        const np = new URLSearchParams(searchParams)
        np.set('policyId', policy.productId.toString())
        setSearchParams(np)
    }, [policy.productId, searchParams, setSearchParams])
    const { symbol } = useCountryContext()

    return (
        <Card
            key={policy.productId}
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
                        src="/assets/images/life-insurance-company.png"
                        height={50}
                        width={50}
                        sx={{ objectFit: 'contain', objectPosition: 'center' }}
                        bgcolor="common.white"
                        borderRadius={3}
                    />
                    <Typography variant="h6">{policy.productName}</Typography>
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
                        {policy.claimSettlment}%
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
                        {policy.premiumPaymentTerm} Years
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
                        {policy.policyTerm} Years
                    </Typography>
                </Stack>
            </Stack>
            <Button
                // href={`${policy.productId}?${searchParams}`}
                variant="contained"
                color="info"
                onClick={updateParams}
            >
                {symbol}
                {Math.ceil((policy.modalPremium ?? 0) / 12)} / M
            </Button>
        </Card>
    )
}
