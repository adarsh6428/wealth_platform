import { BorderColorOutlined } from '@mui/icons-material'
import {
    Button,
    Container,
    Divider,
    Grid,
    IconButton,
    Stack,
    Typography,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'

export const VehicleDetails = () => {
    const navigate = useNavigate()
    const { insuranceType } = useMotorInsuranceContext()
    const { customerData } = useCustomerContext()
    const { motor, customerId } = useParams()
    return (
        <>
            <Header
                options={{
                    text: {
                        title:
                            insuranceType.length > 0
                                ? insuranceType
                                : 'Motor Insurance',
                        subtitle: `${customerData?.firstName ?? ''} ${customerData?.lastName ?? ''}`,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <Container>
                <Stack gap={2.5} sx={{ mb: 12 }}>
                    <Typography variant="h4">Car Details</Typography>

                    <Stack
                        gap={2}
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                    >
                        <Stack gap={0.5}>
                            <Typography variant="body1">Car Number</Typography>
                            <Typography variant="h6">MH-01-MX-0555</Typography>
                        </Stack>
                        <IconButton>
                            <BorderColorOutlined />
                        </IconButton>
                    </Stack>

                    <Divider />

                    <Stack gap={0.5}>
                        <Typography variant="body1">Owner Name</Typography>
                        <Typography variant="h6">BL Naveen</Typography>
                    </Stack>

                    <Stack gap={0.5}>
                        <Typography variant="body1">Manufacturer</Typography>
                        <Typography variant="h6">Honda</Typography>
                    </Stack>

                    <Stack gap={0.5}>
                        <Typography variant="body1">Make Model</Typography>
                        <Typography variant="h6">
                            Honda Amaze 1.2L XZ
                        </Typography>
                    </Stack>

                    <Stack gap={0.5}>
                        <Typography variant="body1">Chassis Number</Typography>
                        <Typography variant="h6">M349FK39DGOINXXXXX</Typography>
                    </Stack>

                    <Grid container spacing={2}>
                        <Grid xs={6} item>
                            <Stack gap={0.5}>
                                <Typography variant="body1">
                                    Vehicle Class
                                </Typography>
                                <Typography variant="h6">4WN</Typography>
                            </Stack>
                        </Grid>
                        <Grid xs={6} item>
                            <Stack gap={0.5}>
                                <Typography variant="body1">
                                    Est. Vehicle Weight
                                </Typography>
                                <Typography variant="h6">305</Typography>
                            </Stack>
                        </Grid>
                        <Grid xs={6} item>
                            <Stack gap={0.5}>
                                <Typography variant="body1">
                                    Fuel Type
                                </Typography>
                                <Typography variant="h6">Petrol</Typography>
                            </Stack>
                        </Grid>
                        <Grid xs={6} item>
                            <Stack gap={0.5}>
                                <Typography variant="body1">Colour</Typography>
                                <Typography variant="h6">Dark Blue</Typography>
                            </Stack>
                        </Grid>
                        <Grid xs={6} item>
                            <Stack gap={0.5}>
                                <Typography variant="body1">
                                    Insurance Validity
                                </Typography>
                                <Typography variant="h6">
                                    13th Sep, 23
                                </Typography>
                            </Stack>
                        </Grid>
                        <Grid xs={6} item>
                            <Stack gap={0.5}>
                                <Typography variant="body1">
                                    Registration Date
                                </Typography>
                                <Typography variant="h6">
                                    11th Sep, 10
                                </Typography>
                            </Stack>
                        </Grid>
                    </Grid>

                    <Divider />

                    <Stack
                        gap={2}
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                    >
                        <Stack gap={0.5}>
                            <Typography variant="body1">
                                Previous Policy Status
                            </Typography>
                            <Typography variant="h6">Not Expired</Typography>
                        </Stack>
                        <IconButton>
                            <BorderColorOutlined />
                        </IconButton>
                    </Stack>

                    <Stack
                        gap={2}
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                    >
                        <Stack gap={0.5}>
                            <Typography variant="body1">
                                Claims In Previous Policy
                            </Typography>
                            <Typography variant="h6">No</Typography>
                        </Stack>
                        <IconButton>
                            <BorderColorOutlined />
                        </IconButton>
                    </Stack>
                </Stack>

                <ButtonContainer
                    sx={{
                        position: 'fixed',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        backgroundColor: 'primary.dark',
                    }}
                >
                    <Button
                        variant="contained"
                        href={`/${customerId}/${motor}/motor-insurance/offers-list`}
                        fullWidth
                    >
                        See Offers
                    </Button>
                </ButtonContainer>
            </Container>
        </>
    )
}
