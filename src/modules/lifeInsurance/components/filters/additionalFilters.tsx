import { MenuItem, Select, Stack, Typography } from '@mui/material'
import { RadioButtonsWithDivider } from 'src/components'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy/context'
import { paymentOptions } from '../..'

export function AdditionalFilters() {
    const {
        searchParams,
        handleApplyFilterOnChange,
        setFilters,
        filters,
        lifeCoverValueOptions,
        coverageYearsOptionsValues,
    } = useLifePolicyContext()
    return (
        <Stack>
            <Stack>
                <Typography variant="overline">Life Cover</Typography>
                <Select
                    value={
                        searchParams.get('life-cover') ??
                        lifeCoverValueOptions[0].value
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
                    {lifeCoverValueOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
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
                        coverageYearsOptionsValues[0].value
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
                    {coverageYearsOptionsValues.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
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
            {/* <Stack>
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
            </Stack> */}
        </Stack>
    )
}
