import {
    Box,
    Button,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'

export const Addons = () => {
    const theme = useTheme()
    return (
        <Card className="customise-plan-card">
            <Typography
                // TODO: Work on add ons
                variant="h4"
                className="customise-plan-card-title"
            >
                Add-ons
            </Typography>

            <Stack className="button-grid">
                {/* {healthOfferPlan?.AddOns.map((addon) => (
                                <Button
                                    color="info"
                                    key={addon}
                                    variant="contained"
                                >
                                    {addon}
                                </Button>
                            ))} */}
                {/* <Chip
                                label="Personal Accident"
                                sx={{ fontSize: '16px', height: '40px' }}
                                color="info"
                            />
                            <Chip
                                label="Critical Illness"
                                sx={{ fontSize: '16px', height: '40px' }}
                                color="primary"
                            /> */}
                <Button color="info" variant="contained">
                    Personal Accident
                </Button>
                <Button
                    variant="contained"
                    sx={{
                        backgroundColor: 'common.lightThemeBlue',
                    }}
                >
                    Critical Illness
                </Button>
            </Stack>

            <Divider />

            <Box>
                <Stack className="card-checkbox-grid">
                    <FormControlLabel
                        control={<Checkbox color="secondary" />}
                        sx={{
                            '& .MuiButtonBase-root': {
                                color: 'common.white',
                            },
                        }}
                        label=""
                    />
                    <Typography className="price-text">+995 / Y</Typography>
                </Stack>

                {/* // TODO: Use proper img for health Product */}
                <Box
                    component="img"
                    src="https://picsum.photos/100/50"
                    sx={{
                        marginTop: '8px',
                        borderRadius: 1,
                    }}
                />

                <Typography fontWeight={700} sx={{ marginTop: '20px' }}>
                    Supra Super Topup (I)
                </Typography>
                <Typography variant="body2" sx={{ marginTop: '5px' }}>
                    Get an additional 100% of base sum-insured on same claim, in
                    single hospitalisation after exhaustion of base sum insured
                </Typography>
            </Box>

            <Divider />

            <Box>
                <Stack className="card-checkbox-grid">
                    <FormControlLabel
                        control={<Checkbox color="secondary" />}
                        sx={{
                            '& .MuiButtonBase-root': {
                                color: 'common.white',
                            },
                        }}
                        label=""
                    />
                    <Typography className="price-text">+995 / Y</Typography>
                </Stack>

                <Typography variant="h6">Health Recharge</Typography>
                <Typography variant="body2" sx={{ marginTop: '5px' }}>
                    Get an additional 100% of base sum-insured on same claim, in
                    single hospitalisation after exhaustion of base sum insured
                </Typography>
            </Box>

            <Divider />

            <Box>
                <Stack className="card-checkbox-grid">
                    <FormControlLabel
                        control={<Checkbox color="secondary" />}
                        sx={{
                            '& .MuiButtonBase-root': {
                                color: 'common.white',
                            },
                        }}
                        label=""
                    />
                    <Typography className="price-text">+995 / Y</Typography>
                </Stack>

                <Typography variant="body1" fontWeight={700}>
                    Super Mediclaim - Cancer Indemnity
                </Typography>
                <Typography variant="body2" sx={{ marginTop: '5px' }}>
                    Get health checkup and vaccination cover
                </Typography>
            </Box>
        </Card>
    )
}
