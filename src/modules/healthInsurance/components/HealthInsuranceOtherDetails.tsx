import {
    Box,
    Button,
    Card,
    Checkbox,
    Container,
    Divider,
    FormControl,
    FormControlLabel,
    FormGroup,
    MenuItem,
    Radio,
    RadioGroup,
    Select,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { ApiSetObjectState, useHealthContext } from 'src/providers/health'
import { diseases } from '../health.constants'
import { useHealthApiValues } from '../hooks'

export default function HealthInsuranceOtherDetails() {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()
    const { customerId } = useParams()

    const updateObject = useHealthApiValues()
    const { apiHeaderData } = useHealthContext()

    const handleCoverTypeChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const updatedValue = event.target.value
        const updatedPolicyDetails = (
            apiHeaderData as ApiSetObjectState
        ).PolicyDetails.map((entry) =>
            entry.key === '@COVERAGETYPE'
                ? { ...entry, value: updatedValue }
                : entry
        )

        updateObject('PolicyDetails', updatedPolicyDetails)
    }

    const [selectedCoverType, setSelectedCoverType] = useState(
        (apiHeaderData as ApiSetObjectState).PolicyDetails.find(
            (item) => item.key === '@COVERAGETYPE'
        )?.value || ''
    )

    return (
        <HealthOtherDetailsStyle>
            <Container>
                <Typography component="div" sx={{ marginY: 2 }}>
                    <Box className="other-heading-title">Other Details</Box>
                    <Box className="other-details-box">Propser</Box>
                    <FormControl fullWidth className="other-select-dropdown">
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
                    <Box className="other-details-box">Cover Type</Box>
                    <Card sx={{ paddingX: 2, borderRadius: '10px' }}>
                        <RadioGroup
                            aria-labelledby="Cover Type"
                            name="covertype"
                            onChange={(event) => handleCoverTypeChange(event)}
                            defaultValue={
                                (
                                    apiHeaderData as ApiSetObjectState
                                ).PolicyDetails.find(
                                    (item) => item.key === '@COVERAGETYPE'
                                )?.value || ''
                            }
                        >
                            <FormControlLabel
                                value="INFF"
                                control={<Radio />}
                                label="Family Floater"
                                className="other-form-radio-element"
                            />
                            <Divider
                                sx={{ background: theme.palette.divider }}
                            />
                            <FormControlLabel
                                value="INDI"
                                control={<Radio />}
                                label="Multi - Individual"
                                className="other-form-radio-element"
                            />
                        </RadioGroup>
                    </Card>
                    <Box className="other-details-box">
                        To-be insured members suffering from any of the
                        following diseases?
                    </Box>
                    <Card
                        sx={{
                            paddingX: 2,
                            borderRadius: '10px',
                            marginBottom: isDesktop ? 0 : 10,
                        }}
                    >
                        <FormGroup>
                            {diseases.map((singleDis, index) => (
                                <FormControlLabel
                                    key={singleDis.value}
                                    control={<Checkbox />}
                                    label={singleDis.label}
                                    className="other-form-radio-element"
                                    sx={{
                                        borderBottom:
                                            diseases.length !== index + 1
                                                ? `1px solid ${theme.palette.divider}`
                                                : 0,
                                    }}
                                />
                            ))}
                        </FormGroup>
                    </Card>
                    <Stack
                        sx={{
                            position: isDesktop ? 'relative' : 'fixed',
                            bottom: 0,
                            width: '100%',
                            left: 0,
                            right: 0,
                            padding: 2,
                            background: theme.palette.common.black,
                        }}
                    >
                        <Button
                            sx={{ flex: 1 }}
                            variant="contained"
                            color="info"
                            onClick={() =>
                                navigate(
                                    `/${customerId}/health-insurance/plans`
                                )
                            }
                        >
                            Show Plans
                        </Button>
                    </Stack>
                </Typography>
            </Container>
        </HealthOtherDetailsStyle>
    )
}

const HealthOtherDetailsStyle = styled(Box)(({ theme }) => ({
    '.other-heading-title': {
        paddingLeft: theme.spacing(2),
        paddingRight: theme.spacing(2),
        padding: theme.spacing(1),
        fontSize: '20px',
        fontWeight: '700',
    },
    '.other-details-box': {
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(1),
        fontSize: '14px',
    },
    '.other-select-dropdown': {
        backgroundColor: theme.palette.background.paper,
        borderRadius: '10px',
        padding: '5px',
        paddingLeft: '15px',
        paddingRight: '15px',
    },
    '.other-form-radio-element': {
        '& .MuiButtonBase-root': {
            color: theme.palette.common.white,
        },
        paddingTop: theme.spacing(1),
        paddingBottom: theme.spacing(1),
    },
}))
