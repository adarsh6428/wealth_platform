import { yupResolver } from '@hookform/resolvers/yup'
import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import {
    ButtonContainer,
    DateInput,
    Header,
    RadioButtons,
} from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'
import { yup } from 'src/utilities'

interface Data {
    claiminPreviousPolicy?: string
    previousPolicyExpired?: string
    policyExpireDate?: string | null
}

export const VehiclePolicy = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()
    const { motor, customerId } = useParams()
    const { insuranceType, vehicleData, setVehicleData } =
        useMotorInsuranceContext()

    const form = useForm({
        defaultValues: {
            policyExpireDate: vehicleData?.policyExpireDate ?? '',
            previousPolicyExpired: vehicleData?.previousPolicyStatus ?? '',
            claiminPreviousPolicy: vehicleData?.claimsInPreviousPolicy ?? '',
        },
        resolver: yupResolver(
            yup.object().shape({
                policyExpireDate: yup.string().when('previousPolicyExpired', {
                    is: (value: string) => value === 'No',
                    then: (schema) => schema.required(),
                }),
                previousPolicyExpired: yup.string(),
                claiminPreviousPolicy: yup.string(),
            })
        ),
    })

    const { handleSubmit } = form

    const onSubmit = (data: Data) => {
        setVehicleData((prev) => ({
            ...prev,
            previousPolicyStatus: data.previousPolicyExpired ?? '',
            claimsInPreviousPolicy: data.claiminPreviousPolicy ?? '',
            policyExpireDate: data.policyExpireDate ?? '',
        }))
        navigate(
            `/${customerId}/${motor}/motor-insurance/newvehicle-details?make=${vehicleData.make}&model=${vehicleData.model}&fuelType=${vehicleData.fueltype}&vehicleid=${vehicleData.vehicleid}&rtoCode=${vehicleData.rtocode}&rtoName=${vehicleData.rtoname}&policyStatus=${data.previousPolicyExpired}&policyClaim=${data.claiminPreviousPolicy}`
        )
    }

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
                        {vehicleData.fueltype} {vehicleData.rtocode}{' '}
                        {vehicleData.rtoname}
                    </Typography>
                </Box>

                <Box>
                    <Typography variant="h4">Previous Policy</Typography>
                </Box>
                <FormProvider {...form}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Box>
                            <Stack flexDirection="row" gap={2} my={1.5}>
                                <RadioButtons
                                    label="Previous Policy Expired?"
                                    name="previousPolicyExpired"
                                    divider
                                    variant="light"
                                    options={[
                                        {
                                            label: 'Yes',
                                            value: 'Yes',
                                        },
                                        {
                                            label: 'No',
                                            value: 'No',
                                        },
                                    ]}
                                    sx={{
                                        flexDirection: 'row',
                                        borderRadius: 1.5,
                                    }}
                                />
                            </Stack>
                        </Box>

                        {form.watch('previousPolicyExpired')?.toLowerCase() ===
                            'no' && (
                            <Box
                                my={1.5}
                                sx={{ borderLeft: '3px solid gray', pl: 2 }}
                            >
                                <DateInput
                                    label="Policy Expire Date"
                                    name="policyExpireDate"
                                    disableFuture
                                    variant="light"
                                    fullWidth
                                />
                            </Box>
                        )}
                        <Box>
                            <Stack flexDirection="row" gap={2} my={1.5}>
                                <RadioButtons
                                    label="Claims made in previous policy?"
                                    name="claiminPreviousPolicy"
                                    divider
                                    variant="light"
                                    options={[
                                        {
                                            label: 'Yes',
                                            value: 'Yes',
                                        },
                                        {
                                            label: 'No',
                                            value: 'No',
                                        },
                                    ]}
                                    sx={{
                                        flexDirection: 'row',
                                        borderRadius: 1.5,
                                    }}
                                />
                            </Stack>
                        </Box>

                        <ButtonContainer
                            sx={{
                                position: 'fixed',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                backgroundColor: 'primary.dark',
                            }}
                        >
                            <Button type="submit" variant="contained" fullWidth>
                                NEXT
                            </Button>
                        </ButtonContainer>
                    </form>
                </FormProvider>
            </Container>
        </>
    )
}
