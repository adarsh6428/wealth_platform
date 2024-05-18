import { ChevronRight } from '@mui/icons-material'
import {
    Box,
    Card,
    Container,
    Grid,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Header } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { fdOffersList } from '../constant'

export const FdOffers = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()

    return (
        <>
            <Header
                options={{
                    text: {
                        title: 'Fixed Deposit Offers',
                        subtitle: customerData?.fullName,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <Grid
                container
                spacing={1}
                columnSpacing={{ xs: 2, sm: 2, md: 3 }}
                p={2}
                bgcolor="background.paper"
            >
                <Grid item xs={6}>
                    <Stack>
                        <Typography variant="body2">
                            Investment Amount
                        </Typography>
                        <Typography variant="h6">₹1,50,00,000</Typography>
                    </Stack>
                </Grid>
                <Grid item xs={6}>
                    <Stack>
                        <Typography variant="body2">Maturity Date</Typography>
                        <Typography variant="h6">02-Nov-2027</Typography>
                    </Stack>
                </Grid>
            </Grid>

            <Container sx={{ mt: 3 }}>
                <Stack gap={0.5}>
                    <Typography variant="h4">11 Offers Available</Typography>
                    <Typography variant="body1">
                        Sorted by interest rate - high to low
                    </Typography>
                </Stack>

                <Stack gap={2} mt={3}>
                    {fdOffersList.map((offers) => (
                        <Card key={offers.id} sx={{ p: 2, borderRadius: 4 }}>
                            <Stack
                                flexDirection="row"
                                justifyContent="space-between"
                                gap={1}
                            >
                                <Stack
                                    gap={1.5}
                                    flexDirection="row"
                                    alignItems="center"
                                >
                                    <Box
                                        component="img"
                                        src={offers.bankLogo}
                                        sx={{ borderRadius: 2 }}
                                    />
                                    <Typography variant="h6">
                                        {offers.bankName}
                                    </Typography>
                                </Stack>
                                <IconButton
                                    onClick={() =>
                                        navigate(
                                            `/${customerData?.customerId}/fixed-deposits/instructions`
                                        )
                                    }
                                >
                                    <ChevronRight color="info" />
                                </IconButton>
                            </Stack>

                            <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                                gap={1.5}
                                mt={1.5}
                            >
                                <Typography
                                    variant="body1"
                                    color="common.lightGreen2"
                                >
                                    {`+ ${offers.returnAmount}`}
                                </Typography>
                                <Typography variant="h4">
                                    {`${offers.percentage.toFixed(2)}%`}
                                </Typography>
                            </Stack>
                        </Card>
                    ))}
                </Stack>
            </Container>
        </>
    )
}
