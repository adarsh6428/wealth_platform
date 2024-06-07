import {
    Box,
    Card,
    Checkbox,
    Chip,
    Divider,
    FormControlLabel,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'

export const Addons = ({
    addOnsList,
}: {
    addOnsList: string[] | undefined
}) => {
    const theme = useTheme()
    return (
        <AddonsStyle>
            <Card className="customise-plan-card">
                <Stack gap={2}>
                    <Typography
                        // TODO: Work on add ons
                        variant="h4"
                        className="customise-plan-card-title"
                    >
                        Add-ons
                    </Typography>

                    <Stack className="button-grid">
                        {addOnsList?.map((item, index) => (
                            <Chip
                                label={item}
                                key={item}
                                sx={{
                                    backgroundColor:
                                        index % 2 === 0
                                            ? 'info.main'
                                            : 'primary.main',
                                }}
                            />
                        ))}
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
                            <Typography className="price-text">
                                +995 / Y
                            </Typography>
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
                            Get an additional 100% of base sum-insured on same
                            claim, in single hospitalisation after exhaustion of
                            base sum insured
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
                            <Typography className="price-text">
                                +995 / Y
                            </Typography>
                        </Stack>

                        <Typography variant="h6">Health Recharge</Typography>
                        <Typography variant="body2" sx={{ marginTop: '5px' }}>
                            Get an additional 100% of base sum-insured on same
                            claim, in single hospitalisation after exhaustion of
                            base sum insured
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
                            <Typography className="price-text">
                                +995 / Y
                            </Typography>
                        </Stack>

                        <Typography variant="body1" fontWeight={700}>
                            Super Mediclaim - Cancer Indemnity
                        </Typography>
                        <Typography variant="body2" sx={{ marginTop: '5px' }}>
                            Get health checkup and vaccination cover
                        </Typography>
                    </Box>
                </Stack>
            </Card>
        </AddonsStyle>
    )
}
const AddonsStyle = styled(Box)(({ theme }) => ({
    '.button-grid': {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        width: '100%',
        gap: theme.spacing(1),
        overflowX: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
            display: 'none',
        },
        '&-ms-overflow-style:': {
            display: 'none',
        },
        '& button': {
            flex: 'none',
            padding: theme.spacing(1.25, 2.5),
            fontSize: theme.spacing(1.75),
            '&:hover': {
                background: theme.palette.background.default,
            },
        },
    },
}))
