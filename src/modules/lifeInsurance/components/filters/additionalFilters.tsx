import {
    FormControlLabel,
    MenuItem,
    Radio,
    RadioGroup,
    Select,
    Stack,
    Typography,
} from '@mui/material'
import { RadioButtonsWithDivider } from 'src/components'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy/context'
import { coverageYearsValues, lifeCoverValues, paymentOptions } from '../..'

export function AdditionalFilters() {
    const { searchParams, handleApplyFilterOnChange, setFilters, filters } =
        useLifePolicyContext()
    return (
        <Stack>
            <Stack>
                <Typography variant="overline">Life Cover</Typography>
                <Select
                    value={
                        searchParams.get('life-cover') ??
                        lifeCoverValues[0].value
                    }
                    sx={{
                        backgroundColor: 'background.paper',
                        borderRadius: 24,
                    }}
                    onChange={(event) =>
                        handleApplyFilterOnChange({
                            event,
                            value: 'life-cover',
                        })
                    }
                >
                    {lifeCoverValues.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {' '}
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
            </Stack>
            <Stack>
                <Typography variant="overline">Coverage</Typography>
                <Select
                    value={
                        searchParams.get('coverage-years') ??
                        coverageYearsValues[0].value
                    }
                    sx={{
                        backgroundColor: 'background.paper',
                        borderRadius: 24,
                    }}
                    onChange={(event) =>
                        handleApplyFilterOnChange({
                            event,
                            value: 'coverage-years',
                        })
                    }
                >
                    {coverageYearsValues.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {' '}
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
            </Stack>
            {/* radioButtons here */}
            <Stack>
                <Typography variant="overline">Payment</Typography>
                <RadioButtonsWithDivider
                    options={paymentOptions}
                    setFilters={setFilters}
                    paramsTitle="paymentTerm"
                />
            </Stack>
            <Stack>
                <Typography variant="overline">Return of premium</Typography>
                <RadioGroup
                    value={filters.returnPremium}
                    onChange={(event) =>
                        handleApplyFilterOnChange({
                            event,
                            value: 'return-premium',
                        })
                    }
                >
                    <FormControlLabel
                        value="on"
                        control={<Radio />}
                        label="On"
                    />
                    <FormControlLabel
                        value="off"
                        control={<Radio />}
                        label="Off"
                    />
                </RadioGroup>
            </Stack>{' '}
        </Stack>
    )
}
