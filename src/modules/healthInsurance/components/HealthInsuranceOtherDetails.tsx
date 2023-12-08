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
    useTheme,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { useViewPort } from 'src/hooks'
import { diseases } from '../health.constants'

export default function HealthInsuranceOtherDetails() {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()
    const { customerId } = useParams()

    return (
        <Container>
            <Typography component="div" sx={{ marginY: 2 }}>
                <Box px={2} p={1} fontSize={20} fontWeight="fontWeightBold">
                    Other Details
                </Box>
                <Box mb={1} fontSize={14}>
                    Propser
                </Box>
                <FormControl
                    fullWidth
                    style={{
                        backgroundColor: theme.palette.background.paper,
                        borderRadius: '10px',
                        padding: '5px',
                        paddingLeft: '15px',
                        paddingRight: '15px',
                    }}
                >
                    <Select variant="standard" defaultValue={1}>
                        <MenuItem value={1} selected>
                            TestUser (self)
                        </MenuItem>
                    </Select>
                </FormControl>
                <Box my={1} mt={2} fontSize={14}>
                    Cover Type
                </Box>
                <Card
                    sx={{
                        paddingX: 2,
                        borderRadius: '10px',
                    }}
                >
                    <RadioGroup
                        defaultValue="female"
                        aria-labelledby="demo-customized-radios"
                        name="customized-radios"
                    >
                        <FormControlLabel
                            value="family"
                            control={<Radio />}
                            label="Family Floater"
                            sx={{ paddingY: 1 }}
                        />
                        <Divider />
                        <FormControlLabel
                            value="multi"
                            control={<Radio />}
                            label="Multi - Individual"
                            sx={{ paddingY: 1 }}
                        />
                    </RadioGroup>
                </Card>
                <Box my={1} mt={2} fontSize={14}>
                    To-be insured members suffering from any of the following
                    diseases?
                </Box>
                <Card
                    sx={{
                        padding: 1,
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
                                sx={{
                                    borderBottom:
                                        diseases.length !== index + 1 ? 1 : 0,
                                    paddingY: 1,
                                    marginX: 0,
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
                            navigate(`/${customerId}/health-insurance/plans`)
                        }
                    >
                        Show Plans
                    </Button>
                </Stack>
            </Typography>
        </Container>
    )
}
