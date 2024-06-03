import {
    Box,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    Stack,
    Typography,
    useTheme,
} from '@mui/material'

export const Riders = ({ ridersList }: { ridersList: string[] }) => {
    const theme = useTheme()

    return (
        <Card className="customise-plan-card">
            <Typography variant="h4" className="customise-plan-card-title">
                Riders
            </Typography>

            <Stack gap={2}>
                {ridersList.map((riders, index) => (
                    <Box key={riders}>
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
                            <Typography className="price-text">
                                TO BE CALCULATED
                            </Typography>
                        </Stack>
                        <Typography variant="body2" fontWeight={700} mt={0.5}>
                            {riders}
                        </Typography>
                        {index !== ridersList.length - 1 ? (
                            <Divider sx={{ mt: 2 }} />
                        ) : null}
                    </Box>
                ))}
            </Stack>

            {/* // TODO: Comment start */}
            {/* <Box>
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
                    <Typography className="side-text">
                        TO BE CALCULATED
                    </Typography>
                </Stack>

                <Typography fontWeight={700}>Enhanced Cover</Typography>
                <Typography variant="body2" sx={{ marginTop: '5px' }}>
                    Get guaranteed cumulative bonus, unlimited reinstatement of
                    sum insured and consumable cover.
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
                    <Typography className="side-text">+₹995 / Y</Typography>
                </Stack>

                <Typography fontWeight={700}>Double Cover</Typography>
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

                    <Typography className="side-text">+₹995 / Y</Typography>
                </Stack>

                <Typography fontWeight={700}>Family Care Cover</Typography>
                <Typography variant="body2" sx={{ marginTop: '5px' }}>
                    Get home care treatment, companion cover and child care
                    cover
                </Typography>

                <Typography
                    fontWeight={700}
                    sx={{ marginTop: '14px', marginBottom: '8px' }}
                >
                    Policy Term
                </Typography>
                <Select
                    // TODO: Custom Input?
                    color="info"
                    value="test1"
                    sx={{
                        width: '100%',
                        color: 'common.white',
                        background: '#1B4753',
                        borderRadius: '8px',
                    }}
                >
                    <MenuItem value="test1" selected>
                        1 Year
                    </MenuItem>
                    <MenuItem value="test2">2 Years</MenuItem>
                    <MenuItem value="test3">3 Years</MenuItem>
                </Select>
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

                    <Typography className="side-text">+₹995 / Y</Typography>
                </Stack>

                <Typography fontWeight={700}>Preventive Care</Typography>
                <Typography variant="body2" sx={{ marginTop: '5px' }}>
                    Get health checkup and vaccination cover
                </Typography>
            </Box> */}
            {/* // TODO: Comment end */}
        </Card>
    )
}
