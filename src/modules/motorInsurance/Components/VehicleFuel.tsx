import {
    Box,
    Button,
    Card,
    Container,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'

export const VehicleFuel = () => {
    const navigate = useNavigate()
    const theme = useTheme()
    const { insuranceType, vehicleData } = useMotorInsuranceContext()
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
                <Box p={1.5} border="1px solid gray" my={2}>
                    <Typography>
                        {vehicleData.make} {vehicleData.model}{' '}
                        {vehicleData.fueltype}
                    </Typography>
                </Box>

                <Stack gap={2.5} sx={{ mb: 12 }}>
                    <Typography variant="h4">Fuel Type</Typography>
                    <Card
                        sx={{
                            border: `1px solid ${theme.palette.info.light}`,
                        }}
                    >
                        <Stack flexDirection="row" gap={2} p={2}>
                            <Typography variant="body1" fontWeight={700}>
                                {vehicleData?.fueltype}
                            </Typography>
                        </Stack>
                    </Card>

                    {/* <Card>
                        <Stack flexDirection="row" gap={2} p={2.5}>
                            <Typography variant="h5">CNG</Typography>
                        </Stack>
                    </Card>

                    <Card>
                        <Stack flexDirection="row" gap={2} p={2.5}>
                            <Typography variant="h5">Diesel</Typography>
                        </Stack>
                    </Card>

                    <Card>
                        <Stack flexDirection="row" gap={2} p={2.5}>
                            <Typography variant="h5">Electric</Typography>
                        </Stack>
                    </Card> */}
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
                        href={`/${customerId}/${motor}/motor-insurance/vehicle-registration?make=${vehicleData.make}&model=${vehicleData.model}&fuelType=${vehicleData.fueltype}&vehicleid=${vehicleData.vehicleid}`}
                        fullWidth
                    >
                        NEXT
                    </Button>
                </ButtonContainer>
            </Container>
        </>
    )
}
