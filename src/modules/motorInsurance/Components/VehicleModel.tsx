import { Search } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    OutlinedInput,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { SetStateAction, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ButtonContainer, Header, InputWrapper } from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'
import { useVehicleModel } from '../hooks'

export const VehicleModel = () => {
    const navigate = useNavigate()
    const { insuranceType, vehicleData, setVehicleData } =
        useMotorInsuranceContext()
    const { customerData } = useCustomerContext()
    const { customerId } = useParams()
    const theme = useTheme()
    const [searchParams] = useSearchParams()
    const { vehicleMasterList } = useVehicleModel()
    const [searchValue, setSearchValue] = useState<string>('')
    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const [showAll, setShowAll] = useState(false)

    const handleViewAllClick = () => {
        setShowAll(true)
    }

    const filteredVehicles = vehicleMasterList?.filter((vehicle) =>
        vehicle.modal.toLowerCase().includes(searchValue.toLowerCase())
    )

    const displayedVehicles = showAll
        ? filteredVehicles
        : filteredVehicles?.slice(0, 5)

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
                        {vehicleData.model ?? 'Car details will appear here..'}
                    </Typography>
                </Box>

                <Box>
                    <Typography variant="h4">Model</Typography>
                </Box>

                <Stack my={1}>
                    <InputWrapper label="Search">
                        <OutlinedInput
                            type="text"
                            sx={{
                                backgroundColor: theme.palette.background.paper,
                                borderRadius: 1.5,
                            }}
                            onChange={handleSearchInput}
                            endAdornment={<Search color="secondary" />}
                            placeholder="Search"
                        />
                    </InputWrapper>
                </Stack>

                <Stack gap={2.5} sx={{ mb: 12 }}>
                    <Typography variant="h4">Popular Makes</Typography>
                    {displayedVehicles?.map((ele) => (
                        <Card
                            key={ele.id}
                            onClick={() =>
                                setVehicleData((prev) => ({
                                    ...prev,
                                    model: ele.modal,
                                    fueltype: ele.fueltype,
                                    vehicleid: `${ele.vehicleid}`,
                                }))
                            }
                            sx={{
                                border:
                                    ele.modal === vehicleData.model
                                        ? `1px solid ${theme.palette.info.light}`
                                        : 'none',
                            }}
                        >
                            <Stack flexDirection="row" gap={2} p={2}>
                                <Typography variant="body1" fontWeight={700}>
                                    {ele?.modal}
                                </Typography>
                            </Stack>
                        </Card>
                    ))}
                </Stack>

                {!showAll && (filteredVehicles?.length ?? 0) > 3 && (
                    <Box
                        sx={{
                            position: 'fixed',
                            bottom: 80,
                            left: 0,
                            right: 0,
                            textAlign: 'center',
                            py: 1,
                        }}
                        onClick={handleViewAllClick}
                    >
                        <Typography variant="body1" fontWeight={700}>
                            VIEW ALL
                        </Typography>
                    </Box>
                )}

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
                        href={`/${customerId}/motor-insurance/vehicle-fuel?make=${vehicleData.make}&model=${vehicleData.model}&fuelType=${vehicleData.fueltype}&vehicleid=${vehicleData.vehicleid}`}
                        fullWidth
                        disabled={!vehicleData.model}
                        sx={{
                            backgroundColor: !vehicleData.model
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
