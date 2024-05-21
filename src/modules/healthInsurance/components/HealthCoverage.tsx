import { Box, Container, Stack, styled, useTheme } from '@mui/material'
import { SetStateAction, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { DropDown, Header } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { calculateAge } from 'src/utilities'

export function HealthCoverage() {
    const theme = useTheme()
    const navigate = useNavigate()
    const { customerId, insuranceType } = useParams()
    const { customerData } = useCustomerContext()

    const headerText = `${customerData?.firstName} ${customerData?.lastName} - ${calculateAge(
        customerData?.dob ?? ''
    )}${customerData?.gender.split('')[0].toUpperCase()} - ${customerData?.customerAddresses.find((item) => item.addressType === 'Permanent')?.cityName}`

    const form = useFormContext()

    const proposerInsuredOptions = [
        {
            label: `${customerData?.firstName} (Self)`,
            value: customerData?.customerId ?? '',
        },
    ]

    const [selectedProposer, setSelectedProposer] = useState(
        proposerInsuredOptions[0]?.value ?? ''
    )

    const handleDropdownChange = (e: {
        target: { value: SetStateAction<string> }
    }) => {
        setSelectedProposer(e.target.value)
    }

    console.log(form.watch())

    return (
        <HealthCoverageStyles>
            <Header
                options={{
                    text: {
                        title: `${insuranceType} Health Coverage`,
                        subtitle: headerText,
                    },
                    // icon: {
                    //     secondary: <MoreVert />, // TODO: Get functionality or remove
                    // },
                    iconAction: {
                        primary: () => navigate(-1),
                    },
                }}
            />
            <Container>
                <Stack gap={2}>
                    <DropDown
                        name="proposerInsured"
                        label="Proposer & Insured"
                        options={proposerInsuredOptions}
                    />
                    {/* <Checkboxlist></Checkboxlist> */}
                    {/* <CheckboxInput
                        color="info"
                        onChange={checkboxChangeHandler}
                        label={type === 'switch' ? 'Switch All' : 'Redeem All'}
                        name="allRedeem"
                    /> */}
                </Stack>

                {/* <Card
                    sx={{
                        pt: 1,
                        gap: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        // backgroundColor: theme.palette.background.default,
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
                </Card>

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
                // TODO: keep disabled until the elements 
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
                </Stack> */}
            </Container>
        </HealthCoverageStyles>
    )
}

export const HealthCoverageStyles = styled(Box)(({ theme }) => ({}))
