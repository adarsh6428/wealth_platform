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

export const Riders = ({
    ridersList,
}: {
    ridersList: {
        key: string
        value: string
    }[]
}) => {
    const theme = useTheme()

    return (
        <Card className="customise-plan-card">
            <Typography variant="h4" className="customise-plan-card-title">
                Riders
            </Typography>

            <Stack gap={2}>
                {ridersList?.map((riders, index) => (
                    <Box key={riders.key}>
                        <Stack
                            className="card-checkbox-grid"
                            alignItems="flex-start"
                        >
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        color="secondary"
                                        id={`riders-${riders.key.replace(/\s+/g, '')}`}
                                        name="@PR_SAA"
                                    />
                                }
                                sx={{
                                    '& .MuiButtonBase-root': {
                                        color: 'common.white',
                                    },
                                }}
                                label={undefined}
                            />
                            <Typography variant="body2" className="price-text">
                                {/* // TODO: Fix the calculated text */}
                                TO BE CALCULATED
                            </Typography>
                        </Stack>
                        <label
                            htmlFor={`riders-${riders.key.replace(/\s+/g, '')}`}
                        >
                            <Typography variant="body2" fontWeight={700}>
                                {/* // TODO: Fix the rupee icon */}
                                {riders.key}
                            </Typography>
                            <Typography
                                variant="body2"
                                fontWeight={400}
                                mt={0.5}
                            >
                                {riders.value}
                            </Typography>
                        </label>

                        {index !== ridersList.length - 1 ? (
                            <Divider sx={{ mt: 2 }} />
                        ) : null}
                    </Box>
                ))}
            </Stack>
        </Card>
    )
}
