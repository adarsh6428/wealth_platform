import { Search } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Container,
    OutlinedInput,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, Header, InputWrapper } from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'
import { useVehicleRegistration } from '../hooks'

export const VehicleRegistration = () => {
    const navigate = useNavigate()
    const { insuranceType, vehicleData, setVehicleData } =
        useMotorInsuranceContext()
    const { customerData } = useCustomerContext()
    const { motor, customerId } = useParams()
    const { rtoMasterList, getRTOMasterFilters } = useVehicleRegistration()

    const theme = useTheme()
    const [searchValue, setSearchValue] = useState<string>('')

    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const filteredRTOData = rtoMasterList?.filter((vehicle) => {
        const searchValueLower = searchValue.toLowerCase()
        return (
            vehicle.rtoname.toLowerCase().includes(searchValueLower) ||
            vehicle.rtocode.toLowerCase().includes(searchValueLower)
        )
    })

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
                    <Typography variant="h4">Registration</Typography>
                </Box>

                <Stack my={1}>
                    <InputWrapper label="RTO">
                        <OutlinedInput
                            type="text"
                            sx={{
                                backgroundColor: theme.palette.background.paper,
                                borderRadius: 1.5,
                            }}
                            onChange={handleSearchInput}
                            endAdornment={<Search color="secondary" />}
                            placeholder="Search by RTO code or name"
                        />
                    </InputWrapper>
                </Stack>

                <Stack gap={2.5} sx={{ mb: 12 }}>
                    <Typography variant="body2" pt={0.5}>
                        Based on {customerData?.firstName ?? ''}&apos;s Location
                    </Typography>

                    <Typography variant="h4">Nearby RTOs</Typography>
                    {getRTOMasterFilters.isLoading ? (
                        <CircularProgress sx={{ alignSelf: 'center' }} />
                    ) : (
                        filteredRTOData?.map((ele) => (
                            <Card
                                key={ele.rtoid}
                                onClick={() =>
                                    setVehicleData((prev) => ({
                                        ...prev,
                                        rtoname: ele.rtoname,
                                        rtocode: ele.rtocode,
                                    }))
                                }
                                sx={{
                                    border:
                                        ele.rtoname === vehicleData.rtoname &&
                                        ele.rtocode === vehicleData.rtocode
                                            ? `1px solid ${theme.palette.info.light}`
                                            : 'none',
                                }}
                            >
                                <Stack flexDirection="row" gap={2} p={2}>
                                    <Typography
                                        variant="body1"
                                        fontWeight={700}
                                    >
                                        {ele.rtocode} {ele.rtoname}
                                    </Typography>
                                </Stack>
                            </Card>
                        ))
                    )}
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
                        href={`/${customerId}/${motor}/motor-insurance/vehicle-policy?make=${vehicleData.make}&model=${vehicleData.model}&fuelType=${vehicleData.fueltype}&vehicleid=${vehicleData.vehicleid}&rtoCode=${vehicleData.rtocode}&rtoName=${vehicleData.rtoname}`}
                        fullWidth
                        disabled={!vehicleData.rtocode}
                        sx={{
                            backgroundColor: !vehicleData.rtocode
                                ? 'gray !important'
                                : '',
                            color: 'white !important',
                        }}
                    >
                        NEXT
                    </Button>
                </ButtonContainer>
            </Container>
        </>
    )
}
