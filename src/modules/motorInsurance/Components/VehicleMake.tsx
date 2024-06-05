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
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, Header, InputWrapper } from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'

export const VehicleMake = () => {
    const navigate = useNavigate()
    const { insuranceType } = useMotorInsuranceContext()
    const { customerData } = useCustomerContext()
    const { customerId } = useParams()
    const theme = useTheme()
    const [searchValue, setSearchValue] = useState<string>('')
    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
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
                    <Typography>Car details will appear here..</Typography>
                </Box>

                <Box>
                    <Typography variant="h4">Make</Typography>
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

                    <Card>
                        <Stack flexDirection="row" gap={2} p={2.5}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: '50%',
                                    width: '50px',
                                    height: '50px',
                                    padding: '10px',
                                    backgroundColor: 'gray',
                                }}
                            >
                                <Typography variant="h5">T</Typography>
                            </Box>
                            <Typography variant="h5" pt={1.4}>
                                Tata
                            </Typography>
                        </Stack>
                    </Card>
                </Stack>

                <Box
                    sx={{
                        position: 'fixed',
                        bottom: 80,
                        left: 0,
                        right: 0,
                        textAlign: 'center',
                        py: 1,
                    }}
                >
                    <Typography variant="h5">VIEW ALL</Typography>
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
                    <Button
                        variant="contained"
                        href={`/${customerId}/motor-insurance/vehicle-model`}
                        fullWidth
                    >
                        NEXT
                    </Button>
                </ButtonContainer>
            </Container>
        </>
    )
}
