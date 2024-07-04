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
        form.watch('@OPTIONALPACKAGE')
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
                // name="@OPTIONALPACKAGE"
                {...form.register('@OPTIONALPACKAGE', {
                    required: {
                        value: true,
                        message: 'Optional Package is required',
                    },
                })}
                value={currentPackage}
                defaultValue={form.watch('@OPTIONALPACKAGE')}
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
                            {pack.value.length > 0 && (
                                <label
                                    htmlFor={`optional-${pack.key.replace(/\s+/g, '')}`}
                                >
                                    {
                                        // For parsing the html received from backend
                                        <div
                                            style={{
                                                fontSize: '14px',
                                                marginTop: '4px',
                                                fontWeight: 400,
                                            }}
                                            dangerouslySetInnerHTML={{
                                                __html: pack.value,
                                            }}
                                        />
                                    }
                                    {/* 
                                    <Typography
                                        variant="body2"
                                        fontWeight={400}
                                        mt={0.5}
                                        // dangerouslySetInnerHTML={{}}
                                    >
                                        {pack.value}
                                    </Typography>
                                */}
                                </label>
                            )}
                        </Box>
                    ))}
                </Stack>
            </RadioGroup>
        </Card>
    )
}
