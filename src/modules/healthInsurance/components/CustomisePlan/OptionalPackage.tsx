import {
    Box,
    Card,
    Divider,
    FormControlLabel,
    Radio,
    RadioGroup,
    Stack,
    Typography,
} from '@mui/material'
import { IKeyValue, Nullable } from 'src/utilities'

export const OptionalPackage = ({
    packages,
}: {
    packages: Nullable<IKeyValue[]>
}) => (
    <Card className="customise-plan-card">
        <Typography variant="h4" className="customise-plan-card-title">
            Optional Package
        </Typography>

        <Stack gap={2} mt={2}>
            <RadioGroup name="@OPTIONALPACKAGE">
                {packages?.map((pack, index) => (
                    <Box key={pack.key}>
                        {index !== 0 ? <Divider sx={{ mb: 2 }} /> : null}

                        <Stack
                            className="card-checkbox-grid"
                            alignItems="flex-start"
                        >
                            <FormControlLabel
                                label={pack.key}
                                value={pack.key}
                                control={
                                    <Radio
                                        id={`optional-${pack.key.replace(/\s+/g, '')}`}
                                    />
                                }
                            />
                        </Stack>
                        <label
                            htmlFor={`optional-${pack.key.replace(/\s+/g, '')}`}
                        >
                            <Typography variant="body1" fontWeight={700}>
                                {pack.key}
                            </Typography>
                            {pack.value.length > 0 && (
                                <Typography
                                    variant="body2"
                                    fontWeight={400}
                                    mt={0.5}
                                >
                                    {pack.value}
                                </Typography>
                            )}
                        </label>
                    </Box>
                ))}
            </RadioGroup>
        </Stack>
    </Card>
)
