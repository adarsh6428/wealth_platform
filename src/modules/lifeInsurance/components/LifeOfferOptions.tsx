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
import { useSearchParams } from 'react-router-dom'
import { RadioButtonsWithDivider } from 'src/components'
import { ButtonContainer } from 'src/components/inputs/buttonContainer'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy'
import { OffersRecommendationSchema } from '../lifeInsurance.contants'

export function LifeOfferOptions() {
    const [searchParams] = useSearchParams()
    const { getLifeOffers } = useLifePolicyContext()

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
                        Rohan has a companion in building a brighter future
                        through expert life insurance guidance.
                    </Typography>
                </Stack>
                <Box flex={1}>
                    <Typography variant="h4" fontWeight={800}>
                        Let’s know a little more about you first!
                    </Typography>
                    <Box>
                        {OffersRecommendationSchema.map((item) => (
                            <Box key={item.key} className="card-container">
                                <Typography paddingTop={2} variant="h6">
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
                    onClick={getLifeOffers}
                    href={`policies?${searchParams.toString()}`}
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
