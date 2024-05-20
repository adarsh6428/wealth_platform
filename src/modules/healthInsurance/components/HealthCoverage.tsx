import { MoreVert } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Checkbox,
    Container,
    FormControl,
    FormControlLabel,
    MenuItem,
    Select,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { Header } from 'src/components'
import { useViewPort } from 'src/hooks'
import { useCustomerContext } from 'src/providers'
import { diseases } from '../health.constants'

export function HealthCoverage() {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()
    const { customerId, insuranceType } = useParams()
    const { customerData } = useCustomerContext()

    console.log(customerData)

    return (
        <>
            <Header
                options={{
                    text: {
                        title: `${insuranceType} Health Coverage`,
                        subtitle: `${customerData?.firstName} ${customerData?.lastName} - 32M - ${customerData?.customerAddresses.find((item) => item.addressType === 'Permanent')?.cityName}`,
                    },
                    icon: {
                        secondary: <MoreVert />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Container>
                <Card
                    sx={{
                        pt: 1,
                        gap: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        backgroundColor: theme.palette.background.default,
                        marginBottom: isDesktop ? 0 : 10,
                    }}
                >
                    <Typography component="div">Proposer & Insured</Typography>

                    <FormControl
                        fullWidth
                        style={{
                            backgroundColor: theme.palette.background.paper,
                            borderRadius: '10px',
                            padding: '5px',
                        }}
                    >
                        <Select
                            variant="standard"
                            defaultValue={1}
                            disableUnderline
                        >
                            <MenuItem value={1} selected>
                                TestUser (self)
                            </MenuItem>
                        </Select>
                    </FormControl>

                    <Typography mt={1}>
                        To-be insured member suffering from any of the following
                        diseases?
                    </Typography>
                    <Card sx={{ px: 2, py: 1, borderRadius: 2 }}>
                        {diseases.map((dis, i) => (
                            <Box
                                key={dis.value}
                                display="flex"
                                alignItems="center"
                                borderTop={i === 0 ? 0 : '1px solid #E2E8F0;'}
                                py={0.5}
                            >
                                <FormControlLabel
                                    control={<Checkbox value={dis.value} />}
                                    label={dis.label}
                                    sx={{
                                        '& .MuiButtonBase-root': {
                                            color: theme.palette.common.white,
                                        },
                                    }}
                                />
                            </Box>
                        ))}
                    </Card>
                </Card>

                <Stack
                    sx={{
                        position: isDesktop ? 'relative' : 'fixed',
                        bottom: 0,
                        width: '100%',
                        left: 0,
                        right: 0,
                        padding: 2,
                    }}
                >
                    <Button
                        sx={{ flex: 1 }}
                        variant="contained"
                        color="info"
                        onClick={() =>
                            navigate(
                                `/${customerId}/health-insurance/coverage-steps`
                            )
                        }
                    >
                        Next Step
                    </Button>
                </Stack>
            </Container>
        </>
    )
}
