import {
    Box,
    Button,
    Card,
    Divider,
    FormControlLabel,
    Radio,
    styled,
    Typography,
} from '@mui/material'
import { ButtonContainer } from 'src/components/inputs/buttonContainer'

const moreDeetsData = [
    {
        label: 'Educational Qualification',
        options: [
            { label: 'Under Graduate', isSelected: false },
            { label: 'Graduate', isSelected: false },
            { label: 'Post Graduate', isSelected: false },
        ],
    },
    {
        label: 'Financial Stability',
        options: [
            { label: 'Vary Unstable', isSelected: false },
            { label: 'Unstable', isSelected: false },
            { label: 'Somewhat Stable', isSelected: false },
            { label: 'Stable', isSelected: false },
            { label: 'Very Stable', isSelected: false },
        ],
    },
    {
        label: 'Annual Income',
        options: [
            { label: 'Up to ₹5L', isSelected: false },
            { label: '₹5L to ₹10L', isSelected: false },
            { label: '₹15L to ₹20L', isSelected: false },
            { label: 'Above ₹20L', isSelected: false },
        ],
    },
]

export function MoreDetails() {
    return (
        <MoreDetailsStyled>
            <Typography variant="h4" fontWeight={800}>
                Let’s know a little more about you first!
            </Typography>
            <Box>
                {moreDeetsData.map((head) => (
                    <Box key={head.label} className="card-container">
                        <Typography paddingTop={2} variant="h6">
                            {head.label}
                        </Typography>
                        <Card className="card">
                            {head.options.map((option, optionIndex) => (
                                <Box
                                    key={option.label}
                                    className="option-container"
                                >
                                    {/* <InputWrapper label={option.label}>
                                        <RadioButtons options={option} />
                                    </InputWrapper> */}
                                    <FormControlLabel
                                        sx={{ padding: 0.5 }}
                                        control={<Radio />}
                                        label={option.label}
                                    />
                                    {optionIndex !==
                                        head.options.length - 1 && <Divider />}
                                </Box>
                            ))}
                        </Card>
                    </Box>
                ))}
            </Box>
            <ButtonContainer>
                <Button
                    sx={{ flex: { xs: 1, md: 'none' } }}
                    variant="contained"
                >
                    SAVE AND EXIT
                </Button>
            </ButtonContainer>
        </MoreDetailsStyled>
    )
}

const MoreDetailsStyled = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(2),
    gap: theme.spacing(2),
    position: 'relative',
    '.card-container': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(2),
        '.card': {
            borderRadius: 15,
            padding: theme.spacing(2),
        },
    },
}))
