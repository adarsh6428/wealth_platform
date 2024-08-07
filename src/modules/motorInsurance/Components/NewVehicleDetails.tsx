import { Button, Container, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AutoCompleteInput, ButtonContainer, Header } from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'
import { VehicleModelData } from 'src/utilities/types/motorInsurance.types'
import {
    useVehicleMake,
    useVehicleModel,
    useVehicleRegistration,
} from '../hooks'

export const NewVehicleDetails = () => {
    const navigate = useNavigate()
    const { vehicleData, setVehicleData } = useMotorInsuranceContext()
    const { motor, customerId } = useParams()
    const { customerData } = useCustomerContext()
    const { rtoMasterList } = useVehicleRegistration()
    const filterForm = useForm({
        defaultValues: {
            make: vehicleData.make,
            model: vehicleData.model,
            fueltype: vehicleData.fueltype,
            registration: `${vehicleData.rtocode}`,
        },
    })
    const { makeVehicleList } = useVehicleMake()
    const { vehicleMasterList, getVehicleModel } = useVehicleModel()

    const makeOptions =
        makeVehicleList?.map((company) => ({
            label: company.make,
            value: company.make,
        })) ?? []

    const handleMake = () => {
        const dataObj: VehicleModelData = {
            vehicletypeid: motor === 'Car' ? 1 : 2,
            vehiclesubtypeid: motor === 'Car' ? 1 : 2,
            make: filterForm.watch('make') ?? '',
        }
        getVehicleModel.mutate(dataObj)
    }

    const modelOptions =
        vehicleMasterList?.map((company) => ({
            label: company.modal,
            value: company.modal,
        })) ?? []

    const registrationOptions =
        rtoMasterList?.map((company) => ({
            label: `${company?.rtocode} ${company?.rtoname}`,
            value: `${company?.rtocode}`,
        })) ?? []

    const [getFuelType, setGetFuelType] = useState(`${vehicleData?.fueltype}`)

    const [updatedVehicleId, setUpdatedVehicleId] = useState(
        vehicleData?.vehicleid
    )

    const handleModel = (value: string | string[] | null) => {
        setGetFuelType(
            vehicleMasterList?.find((vehicle) => vehicle?.modal === value)
                ?.fueltype ?? ''
        )

        setUpdatedVehicleId(
            (
                vehicleMasterList?.find((vehicle) => vehicle?.modal === value)
                    ?.vehicleid ?? 0
            ).toString()
        )
    }
    const [searchParams, setSearchParams] = useSearchParams()
    const fuelTypeOptions =
        [getFuelType ?? []]?.map((company) => ({
            label: company,
            value: company,
        })) ?? []
    const handleOffer = async () => {
        filterForm.handleSubmit((values) => {
            setVehicleData((prev) => ({
                ...prev,
                make: values?.make,
                model: values?.model,
                vehicleid: updatedVehicleId,
                fueltype: getFuelType,
                rtocode: values?.registration,
            }))
            searchParams.set('make', values?.make ?? '')
            searchParams.set('model', values?.model ?? '')
            searchParams.set('fuelType', getFuelType ?? '')
            searchParams.set('vehicleid', updatedVehicleId ?? '')
            setSearchParams(searchParams)
            navigate(
                `/${customerId}/${motor}/motor-insurance/offers-list?make=${values.make}&model=${values.model}&fuelType=${getFuelType}&vehicleid=${updatedVehicleId}&rtoCode=${vehicleData.rtocode}&rtoName=${vehicleData.rtoname}&policyStatus=${vehicleData.previousPolicyStatus}&policyClaim=${vehicleData.claimsInPreviousPolicy}`
            )
        })()
    }
    return (
        <>
            <Header
                options={{
                    text: {
                        title: 'Motor Insurance',
                        subtitle: `${customerData?.firstName ?? ''} ${customerData?.lastName ?? ''}`,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />

            <Container>
                <Stack gap={2.5} sx={{ my: 2 }}>
                    <Typography variant="h4">{motor} Details</Typography>
                </Stack>
                <FormProvider {...filterForm}>
                    <Stack gap={1}>
                        <AutoCompleteInput
                            variant="dark"
                            name="make"
                            label="Make"
                            placeholder="Make"
                            options={makeOptions}
                            onChangeAction={handleMake}
                            sx={{
                                backgroundColor: 'primary.dark',
                                borderRadius: 4,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 4,
                                    backgroundColor: 'primary.dark',
                                },
                            }}
                        />

                        <AutoCompleteInput
                            variant="dark"
                            name="model"
                            label="Model"
                            placeholder="Model"
                            options={modelOptions}
                            sx={{
                                backgroundColor: 'primary.dark',
                                borderRadius: 4,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 4,
                                    backgroundColor: 'primary.dark',
                                },
                            }}
                            onChangeAction={handleModel}
                        />

                        <AutoCompleteInput
                            variant="dark"
                            name="fueltype"
                            label="Fuel Type"
                            placeholder="Fuel Type"
                            options={fuelTypeOptions}
                            sx={{
                                backgroundColor: 'primary.dark',
                                borderRadius: 4,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 4,
                                    backgroundColor: 'primary.dark',
                                },
                            }}
                        />

                        <AutoCompleteInput
                            variant="dark"
                            name="registration"
                            label="Registration"
                            placeholder="Registration"
                            options={registrationOptions}
                            sx={{
                                backgroundColor: 'primary.dark',
                                borderRadius: 4,
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: 4,
                                    backgroundColor: 'primary.dark',
                                },
                            }}
                        />
                    </Stack>
                </FormProvider>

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
                        onClick={handleOffer}
                        // href={`/${customerId}/${motor}/motor-insurance/offers-list?make=${vehicleData.make}&model=${vehicleData.model}&fuelType=${vehicleData.fueltype}&vehicleid=${vehicleData.vehicleid}&rtoCode=${vehicleData.rtocode}&rtoName=${vehicleData.rtoname}&policyStatus=${vehicleData.previousPolicyStatus}&policyClaim=${vehicleData.claimsInPreviousPolicy}`}
                        fullWidth
                    >
                        CONFIRM & NEXT
                    </Button>
                </ButtonContainer>
            </Container>
        </>
    )
}
