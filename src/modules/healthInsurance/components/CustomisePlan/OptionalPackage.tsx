import {
    Box,
    Card,
    Checkbox,
    Divider,
    FormControlLabel,
    Stack,
    Typography,
} from '@mui/material'

export const OptionalPackage = () => {
    const opPack = [
        { name: 'list' },
        { name: 'list' },
        { name: 'list' },
        { name: 'list' },
    ]

    return (
        <Card className="customise-plan-card">
            <Typography variant="h4" className="customise-plan-card-title">
                Optional Package
            </Typography>

            <Stack gap={2} mt={2}>
                {opPack.map((pack, index) => (
                    <Box key={pack.name}>
                        {index !== 0 ? <Divider sx={{ mb: 2 }} /> : null}
                        <FormControlLabel
                            control={<Checkbox />}
                            label={pack.name}
                            labelPlacement="end"
                        />
                    </Box>
                ))}
            </Stack>
        </Card>
    )
}
