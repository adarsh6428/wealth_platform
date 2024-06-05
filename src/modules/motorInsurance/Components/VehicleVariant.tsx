import { Box, Button, Card, Container, Stack, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'

export const VehicleVariant = () => {
    const navigate = useNavigate()
    const { insuranceType } = useMotorInsuranceContext()
    const { customerData } = useCustomerContext()
    const { customerId } = useParams()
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
                    <Typography>Suzuki Fronx</Typography>
                </Box>

                <Stack gap={2.5} sx={{ mb: 12 }}>
                    <Typography variant="h4">Variant</Typography>
                    <Card>
                        <Stack flexDirection="row" gap={2} p={2.5}>
                            <Typography variant="h5">ASX</Typography>
                        </Stack>
                    </Card>

                    <Card>
                        <Stack flexDirection="row" gap={2} p={2.5}>
                            <Typography variant="h5">XSX</Typography>
                        </Stack>
                    </Card>

                    <Card>
                        <Stack flexDirection="row" gap={2} p={2.5}>
                            <Typography variant="h5">L</Typography>
                        </Stack>
                    </Card>

                    <Card>
                        <Stack flexDirection="row" gap={2} p={2.5}>
                            <Typography variant="h5">XLA</Typography>
                        </Stack>
                    </Card>

                    <Card>
                        <Stack flexDirection="row" gap={2} p={2.5}>
                            <Typography variant="h5">Z</Typography>
                        </Stack>
                    </Card>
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
                        href={`/${customerId}/motor-insurance/vehicle-registration`}
                        fullWidth
                    >
                        NEXT
                    </Button>
                </ButtonContainer>
            </Container>
        </>
    )
}
