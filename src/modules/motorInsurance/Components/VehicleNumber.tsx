import { yupResolver } from '@hookform/resolvers/yup'
import { Button, Card, Container, Stack, Typography } from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Header, TextInput } from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'
import { yup } from 'src/utilities'

export const VehicleNumber = () => {
    const navigate = useNavigate()
    const { insuranceType } = useMotorInsuranceContext()
    const { customerData } = useCustomerContext()
    const { motor, customerId } = useParams()

    const form = useForm({
        defaultValues: {
            vehicleNumber: '',
        },
        resolver: yupResolver(
            yup.object().shape({
                vehicleNumber: yup
                    .string()
                    .required('Vehicle Number is required'),
            })
        ),
    })

    const handleSubmitForm = form.handleSubmit(() =>
        navigate(`/${customerId}/${motor}/motor-insurance/vehicle-details`)
    )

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
                <Stack gap={6} mt={2}>
                    <Card
                        sx={{
                            p: 2,
                            backgroundColor: 'primary.dark',
                            borderRadius: 3,
                        }}
                    >
                        <Stack gap={3}>
                            <Typography variant="h4">
                                Enter To Be Insured {motor}
                                &apos;s RTO Number
                            </Typography>

                            <FormProvider {...form}>
                                <form onSubmit={handleSubmitForm}>
                                    <Stack gap={6}>
                                        <TextInput
                                            name="vehicleNumber"
                                            label={`${motor} Number`}
                                            placeholder={`Enter ${motor} Number`}
                                            fullWidth
                                        />
                                        <Button type="submit">
                                            Fetch Details
                                        </Button>
                                    </Stack>
                                </form>
                            </FormProvider>
                        </Stack>
                    </Card>
                    <Link
                        to={`/${customerId}/${motor}/motor-insurance/vehicle-make`}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                        <Typography variant="h6" textAlign="center">
                            DON&apos;T KNOW NUMBER / NEW {motor?.toUpperCase()}?
                        </Typography>
                    </Link>
                </Stack>
            </Container>
        </>
    )
}
