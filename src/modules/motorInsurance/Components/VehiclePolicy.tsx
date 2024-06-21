import { yupResolver } from '@hookform/resolvers/yup'
import {
    Box,
    Button,
    Container,
    FormControlLabel,
    Radio,
    RadioGroup,
    Stack,
    Typography,
} from '@mui/material'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, DateInput, Header } from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'
import { yup } from 'src/utilities'

interface Data {
    previousClaims?: string
    previousPolicyExpired?: string
    policyExpireDate?: string | null
}

export const VehiclePolicy = () => {
    const navigate = useNavigate()
    const { customerData } = useCustomerContext()
    const { customerId } = useParams()
    const { insuranceType, vehicleData, setVehicleData } =
        useMotorInsuranceContext()

    const form = useForm({
        defaultValues: {
            policyExpireDate: null,
            previousPolicyExpired: 'no',
            previousClaims: 'no',
        },
        resolver: yupResolver(
            yup.object().shape({
                policyExpireDate: yup.string().nullable(),
                previousPolicyExpired: yup
                    .string()
                    .required('Comment is required'),
                previousClaims: yup.string(),
            })
        ),
    })

    const { handleSubmit, watch } = form

    const onSubmit = (data: Data) => {
        setVehicleData((prev) => ({
            ...prev,
            previousPolicyStatus:
                data.previousPolicyExpired === 'no' ? 'Not Expired' : 'Expired',
            claimsInPreviousPolicy: data.previousClaims ?? '',
            policyExpireDate: data.policyExpireDate ?? '',
        }))

        navigate(
            `/${customerId}/motor-insurance/newvehicle-details?make=${vehicleData.make}&model=${vehicleData.model}&fuelType=${vehicleData.fueltype}&vehicleid=${vehicleData.vehicleid}&rtoCode=${vehicleData.rtocode}&rtoName=${vehicleData.rtoname}&policyStatus=${vehicleData.previousPolicyStatus}&policyClaim=${vehicleData.claimsInPreviousPolicy}`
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
                        {vehicleData.fueltype} {vehicleData.rtocode}
                    </Typography>
                </Box>

                <Box>
                    <Typography variant="h4">Previous Policy</Typography>
                </Box>
                <FormProvider {...form}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Box>
                            <Typography variant="h6" my={1.5}>
                                Previous Policy Expired?
                            </Typography>
                            <Stack flexDirection="row" gap={2} my={1.5}>
                                <Controller
                                    name="previousPolicyExpired"
                                    control={form.control}
                                    render={({ field }) => (
                                        <RadioGroup {...field} row>
                                            <Stack
                                                flexDirection="row"
                                                gap={2}
                                                my={1.5}
                                            >
                                                <Box
                                                    sx={{
                                                        border: '1px solid gray',
                                                        p: 1,
                                                        width: '100%',
                                                    }}
                                                >
                                                    <FormControlLabel
                                                        value="yes"
                                                        control={<Radio />}
                                                        label="Yes"
                                                    />
                                                </Box>
                                                <Box
                                                    sx={{
                                                        border: '1px solid gray',
                                                        p: 1,
                                                        width: '100%',
                                                    }}
                                                >
                                                    <FormControlLabel
                                                        value="no"
                                                        control={<Radio />}
                                                        label="No"
                                                    />
                                                </Box>
                                            </Stack>
                                        </RadioGroup>
                                    )}
                                />
                            </Stack>
                        </Box>

                        {watch('previousPolicyExpired') === 'yes' && (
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
                            <Typography variant="h6">
                                Claims made in previous policy?
                            </Typography>
                            <Stack flexDirection="row" gap={2} my={1.5}>
                                <Controller
                                    name="previousClaims"
                                    control={form.control}
                                    render={({ field }) => (
                                        <RadioGroup {...field} row>
                                            <Stack
                                                flexDirection="row"
                                                gap={2}
                                                my={1.5}
                                            >
                                                <Box
                                                    sx={{
                                                        border: '1px solid gray',
                                                        p: 1,
                                                        width: '100%',
                                                    }}
                                                >
                                                    <FormControlLabel
                                                        value="yes"
                                                        control={<Radio />}
                                                        label="Yes"
                                                    />
                                                </Box>
                                                <Box
                                                    sx={{
                                                        border: '1px solid gray',
                                                        p: 1,
                                                        width: '100%',
                                                    }}
                                                >
                                                    <FormControlLabel
                                                        value="no"
                                                        control={<Radio />}
                                                        label="No"
                                                    />
                                                </Box>
                                            </Stack>
                                        </RadioGroup>
                                    )}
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
