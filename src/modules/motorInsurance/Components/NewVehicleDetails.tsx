import { BorderColorOutlined } from '@mui/icons-material'
import {
    Button,
    Container,
    IconButton,
    Stack,
    TextField,
    Typography,
} from '@mui/material'
import { ChangeEvent, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ButtonContainer, Header } from 'src/components'
import { useCustomerContext, useMotorInsuranceContext } from 'src/providers'

type FieldKeys =
    | 'make'
    | 'model'
    | 'fuelType'
    // | 'variant'
    | 'registration'
    | 'previousPolicyStatus'
    | 'claimsInPreviousPolicy'

interface Fields {
    make: string
    model: string
    fuelType: string
    // variant: string
    registration: string
    previousPolicyStatus: string
    claimsInPreviousPolicy: string
}

export const NewVehicleDetails = () => {
    const navigate = useNavigate()
    const { vehicleData } = useMotorInsuranceContext()
    console.log(vehicleData)

    const { customerId } = useParams()
    const { customerData } = useCustomerContext()
    const [fields, setFields] = useState<Fields>({
        make: vehicleData.make ?? '',
        model: vehicleData.model ?? '',
        fuelType: vehicleData.fueltype ?? '',
        // variant: 'XLA',
        registration:
            vehicleData.rtocode && vehicleData.rtoname
                ? `${vehicleData.rtocode} ${vehicleData.rtoname}`
                : '',
        previousPolicyStatus:
            vehicleData.previousPolicyStatus === 'No'
                ? 'Not Expired'
                : 'Expired' ?? '',
        claimsInPreviousPolicy: vehicleData.claimsInPreviousPolicy ?? '',
    })
    // State to manage which field is being edited
    const [editingField, setEditingField] = useState<FieldKeys | null>(null)

    // Function to handle changes in the text fields
    const handleFieldChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target
        setFields({
            ...fields,
            [name]: value,
        })
    }

    console.log(fields)

    // Function to start editing a field
    const handleEditClick = (fieldKey: FieldKeys) => {
        setEditingField(fieldKey)
    }

    // Function to stop editing a field
    const handleBlur = () => {
        setEditingField(null)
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
                    <Typography variant="h4">Car Details</Typography>
                </Stack>

                <Stack>
                    <Stack gap={2}>
                        {(Object.keys(fields) as FieldKeys[]).map(
                            (fieldKey) => (
                                <Stack
                                    key={fieldKey}
                                    gap={2}
                                    flexDirection="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                >
                                    <Stack gap={0.5}>
                                        <Typography variant="body1">
                                            {fieldKey
                                                .replace(/([A-Z])/g, ' $1')
                                                .replace(/^./, (str) =>
                                                    str.toUpperCase()
                                                )
                                                .replace(/\b\w/g, (char) =>
                                                    char.toUpperCase()
                                                )
                                                .replace(/\s+/g, ' ')
                                                .trim()}
                                        </Typography>
                                        {editingField === fieldKey ? (
                                            <TextField
                                                variant="outlined"
                                                name={fieldKey}
                                                value={fields[fieldKey]}
                                                onChange={handleFieldChange}
                                                onBlur={handleBlur}
                                                autoFocus
                                            />
                                        ) : (
                                            <Typography variant="h6">
                                                {fields[fieldKey]}
                                            </Typography>
                                        )}
                                    </Stack>
                                    <IconButton
                                        onClick={() =>
                                            handleEditClick(fieldKey)
                                        }
                                    >
                                        <BorderColorOutlined />
                                    </IconButton>
                                </Stack>
                            )
                        )}
                    </Stack>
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
                        href={`/${customerId}/motor-insurance/offers-list?make=${vehicleData.make}&model=${vehicleData.model}&fuelType=${vehicleData.fueltype}&vehicleid=${vehicleData.vehicleid}&rtoCode=${vehicleData.rtocode}&rtoName=${vehicleData.rtoname}&policyStatus=${vehicleData.previousPolicyStatus}&policyClaim=${vehicleData.claimsInPreviousPolicy}`}
                        fullWidth
                    >
                        See Offers
                    </Button>
                </ButtonContainer>
            </Container>
        </>
    )
}
