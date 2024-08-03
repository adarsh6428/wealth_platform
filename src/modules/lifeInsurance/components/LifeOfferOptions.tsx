import {
    Box,
    Button,
    Card,
    Container,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { RadioButtonsWithDivider } from 'src/components'
import { ButtonContainer } from 'src/components/inputs/buttonContainer'
import { useCustomerContext, useFnaGoalContext } from 'src/providers'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy'
import { OffersRecommendationSchema } from '../lifeInsurance.constants'

export function LifeOfferOptions() {
    const [searchParams, setSearchParams] = useSearchParams()
    const { getLifeOffers } = useLifePolicyContext()
    const { clientFnaData, getClientFna } = useFnaGoalContext()
    const { customerData } = useCustomerContext()

    const annualIncome =
        (clientFnaData?.custFNAList?.[0]?.input?.formValues?.monthlyIncome ??
            0) * 12

    const incomeStability =
        clientFnaData?.custFNAList?.[0]?.input?.formValues?.incomeStability ?? 0

    useEffect(() => {
        const updatedParams = new URLSearchParams(searchParams.toString())

        let annualIncomeCategory
        if (annualIncome <= 500000) {
            annualIncomeCategory = '1'
        } else if (annualIncome <= 1000000) {
            annualIncomeCategory = '2'
        } else if (annualIncome <= 1500000) {
            annualIncomeCategory = '3'
        } else if (annualIncome <= 2000000) {
            annualIncomeCategory = '4'
        } else {
            annualIncomeCategory = '5'
        }
        updatedParams.set('annual-income', annualIncomeCategory)

        let financialStabilityCategory
        if (incomeStability === 10) {
            financialStabilityCategory = 'VUSB'
        } else if (incomeStability === 20) {
            financialStabilityCategory = 'USB'
        } else if (incomeStability === 30) {
            financialStabilityCategory = 'SSB'
        } else if (incomeStability === 40) {
            financialStabilityCategory = 'SB'
        } else if (incomeStability === 50) {
            financialStabilityCategory = 'VSB'
        }
        if (financialStabilityCategory)
            updatedParams.set('financial-stability', financialStabilityCategory)

        setSearchParams(updatedParams.toString(), { replace: true })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [annualIncome, incomeStability])

    const theme = useTheme()
    return (
        <MoreDetailsStyled>
            <Container className="container">
                <Stack
                    sx={{ display: { xs: 'none', md: 'block' } }}
                    flex={1}
                    padding={3}
                    paddingTop={15}
                >
                    <Box
                        height={160}
                        width={160}
                        component="img"
                        src="/assets/images/sheild.png"
                    />
                    <Typography fontSize={36} fontWeight={900}>
                        With Wealth-Right,
                    </Typography>
                    <Typography width="70%" variant="h4" fontWeight={800}>
                        {customerData?.firstName} has a companion in building a
                        brighter future through expert life insurance guidance.
                    </Typography>
                </Stack>
                <Box flex={1}>
                    <Typography variant="h4" fontWeight={800}>
                        Let’s know a little more about you first!
                    </Typography>
                    <Box>
                        {OffersRecommendationSchema.map((item) => (
                            <Box key={item.key} className="card-container">
                                <Typography
                                    paddingTop={2}
                                    variant="body1"
                                    fontWeight={700}
                                >
                                    {item.label}
                                </Typography>
                                <Card className="card">
                                    <RadioButtonsWithDivider
                                        options={item.options}
                                        paramsTitle={item.key}
                                    />
                                </Card>
                            </Box>
                        ))}
                    </Box>
                </Box>
            </Container>
            <ButtonContainer>
                <Button
                    href={`products?${searchParams.toString()}`}
                    disabled={
                        !searchParams.get('financial-stability') ||
                        !searchParams.get('annual-income') ||
                        !searchParams.get('educational-qualification')
                    }
                    sx={{
                        flex: { xs: 1, md: 'none' },
                        '&.Mui-disabled': {
                            background: theme.palette.grey[100],
                        },
                    }}
                    variant="contained"
                >
                    VIEW OFFERS
                </Button>
            </ButtonContainer>
        </MoreDetailsStyled>
    )
}

const MoreDetailsStyled = styled(Box)(({ theme }) => ({
    '.container': {
        display: 'flex',
        flexDirection: 'row',
        paddingTop: theme.spacing(2),
        paddingBottom: theme.spacing(2),
        gap: theme.spacing(2),
        position: 'relative',
        '.card-container': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(2),
            '.card': {
                borderRadius: 15,
                padding: theme.spacing(2),
            },
        },
    },
}))
