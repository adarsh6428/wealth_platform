import {
    Box,
    Card,
    Divider,
    FormControlLabel,
    Radio,
    RadioGroup,
    Typography,
    styled,
    useTheme,
} from '@mui/material'

const RadioOptionLabel = ({
    term,
    premium,
    discount,
}: {
    term: string
    premium: string
    discount?: string
}) => (
    <>
        <Typography variant="body1">{term}</Typography>
        <Typography variant="h6" mt={1}>
            {`₹${parseInt(premium, 10).toLocaleString('en-IN')}`}
        </Typography>
        <Typography variant="body2" sx={{ fontSize: '11px' }}>
            yearly
        </Typography>
        {discount ? (
            // TODO: Confirm the discount is correct
            <Typography variant="body2" sx={{ fontSize: '11px' }}>
                {`₹${parseInt(discount, 10).toLocaleString('en-IN')} OFF`}
            </Typography>
        ) : null}
    </>
)

export const PlanDetailsHeader = () => {
    const theme = useTheme()
    // TODO: to pass custom data for years
    // TODO: Fix UI overflow

    // const [sumAssured, setSumAssured] = useState<number>(
    //     parseInt(sumAssuredPlan, 10)
    // )

    // const handleSumAssuredInput = (event: { target: { value: string } }) => {
    //     const inputValue = event.target.value
    //     const numericValue = inputValue.replace(/[^\d]/g, '')
    //     const parsedValue = numericValue === '' ? 0 : parseInt(numericValue, 10)
    //     setSumAssured(parsedValue)
    // }

    return (
        <Card className="customise-plan-card">
            <Typography variant="h4" className="customise-plan-card-title">
                Plan Details
            </Typography>

            {/* // Redudant Sum Assured, to be removed */}
            {/* <InputWrapper label="Sum Assured">
                <OutlinedInput
                    type="text"
                    sx={{
                        backgroundColor: 'primary.dark',
                    }}
                    onChange={handleSumAssuredInput}
                    value={`₹ ${sumAssured.toLocaleString('en-IN')}`}
                />
            </InputWrapper> */}

            <Typography variant="h6">Plan Term</Typography>
            <CustomTermPlanStyles>
                <RadioGroup className="plan-term-container" name="plan-term">
                    <FormControlLabel
                        value="1st"
                        control={<Radio color="secondary" />}
                        label={
                            <RadioOptionLabel term="1 Year" premium="100000" />
                        }
                        sx={{ flex: 1, m: 0 }}
                        labelPlacement="bottom"
                    />
                    <Divider
                        flexItem
                        sx={{
                            background: theme.palette.divider,
                            borderWidth: '1px',
                        }}
                    />
                    <FormControlLabel
                        value="2nd"
                        control={<Radio color="secondary" />}
                        label={
                            <RadioOptionLabel
                                term="2 Year"
                                premium="20000000"
                                discount="5000000"
                            />
                        }
                        sx={{ flex: 1, m: 0 }}
                        labelPlacement="bottom"
                    />
                    <Divider
                        flexItem
                        sx={{
                            background: theme.palette.divider,
                            borderWidth: '1px',
                        }}
                    />
                    <FormControlLabel
                        value="3rd"
                        control={<Radio color="secondary" />}
                        label={
                            <RadioOptionLabel
                                term="3 Year"
                                premium="300000"
                                discount="100000"
                            />
                        }
                        sx={{ flex: 1, m: 0 }}
                        labelPlacement="bottom"
                    />
                </RadioGroup>
            </CustomTermPlanStyles>
        </Card>
    )
}

const CustomTermPlanStyles = styled(Box)(({ theme }) => ({
    '.plan-term-container': {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        textAlign: 'center',
        gap: theme.spacing(0.5),
        padding: theme.spacing(1.5),
        marginTop: theme.spacing(1),
        borderRadius: theme.spacing(1),
        backgroundColor: theme.palette.primary.dark,
    },
}))
