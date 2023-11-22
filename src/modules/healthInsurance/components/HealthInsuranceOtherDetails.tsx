import {
    Box,
    Button,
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
    Typography,
    useTheme,
} from '@mui/material'
import { diseases } from '../health.constants'

export default function HealthInsuranceOtherDetails() {
    const theme = useTheme()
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
                        backgroundColor: theme.palette.primary.main,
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
                <Box
                    sx={{
                        backgroundColor: theme.palette.primary.main,
                        padding: 1,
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
                            control={<Radio size="small" />}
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
                </Box>
                <Box my={1} mt={2} fontSize={14}>
                    To-be insured members suffering from any of the following
                    diseases?
                </Box>
                <Box
                    sx={{
                        backgroundColor: theme.palette.primary.main,
                        padding: 1,
                        paddingX: 2,
                        borderRadius: '10px',
                        marginBottom: 2,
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
                                    marginX: 1,
                                    padding: 1,
                                }}
                            />
                        ))}
                    </FormGroup>
                </Box>
                <Button fullWidth variant="contained">
                    SHOW PLANS
                </Button>
            </Typography>
        </Container>
    )
}
