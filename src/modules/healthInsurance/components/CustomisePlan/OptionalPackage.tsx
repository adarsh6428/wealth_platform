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
import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { IKeyValue, Nullable } from 'src/utilities'

export const OptionalPackage = ({
    packages,
}: {
    packages: Nullable<IKeyValue[]>
}) => {
    const form = useFormContext()
    const [currentPackage, setCurrentPackage] = useState<string>(
        form.getValues('@OPTIONALPACKAGE')
    )

    const handlePackageChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { value } = event.target as HTMLInputElement
        form.setValue('@OPTIONALPACKAGE', value)
        setCurrentPackage(value)
    }

    return (
        <Card className="customise-plan-card">
            <Typography variant="h4" className="customise-plan-card-title">
                Optional Package
            </Typography>

            <RadioGroup
                name="@OPTIONALPACKAGE"
                value={currentPackage}
                onChange={handlePackageChange}
            >
                <Stack gap={2} mt={2}>
                    {packages?.map((pack, index) => (
                        <Box key={pack.key}>
                            {index !== 0 ? <Divider sx={{ my: 1 }} /> : null}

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
                                            color="secondary"
                                        />
                                    }
                                />
                            </Stack>
                            <label
                                htmlFor={`optional-${pack.key.replace(/\s+/g, '')}`}
                            >
                                {/* <Typography variant="body1" fontWeight={700}>
                                {pack.key}
                            </Typography> */}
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
                </Stack>
            </RadioGroup>
        </Card>
    )
}
