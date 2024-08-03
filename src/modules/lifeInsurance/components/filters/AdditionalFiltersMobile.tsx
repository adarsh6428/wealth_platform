import { Divider, MenuItem, Select, Stack, Typography } from '@mui/material'
import { useSearchParams } from 'react-router-dom'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy'
import { paymentOptions } from '../..'

export const AdditionalFiltersMobile = () => {
    const [searchParams] = useSearchParams()
    const {
        handleApplyFilterOnChange,
        setFilters,
        filters,
        lifeCoverValueOptions,
        coverageYearsOptionsValues,
    } = useLifePolicyContext()
    return (
        <Stack
            direction="row"
            bgcolor="background.paper"
            justifyContent="space-between"
            gap={2}
            px={2}
            py={1}
            overflow="auto"
        >
            <Stack>
                <Typography variant="body2">Life Cover</Typography>
                <Select
                    disableUnderline
                    variant="standard"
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
                    SelectDisplayProps={{
                        style: {
                            fontSize: 16,
                            fontWeight: 700,
                        },
                    }}
                    inputProps={{
                        'aria-label': 'Life Cover',
                    }}
                >
                    {lifeCoverValueOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
            </Stack>
            <Divider orientation="vertical" />
            <Stack>
                <Typography variant="body2">Coverage</Typography>
                <Select
                    disableUnderline
                    variant="standard"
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
                    SelectDisplayProps={{
                        style: {
                            fontSize: 16,
                            fontWeight: 700,
                        },
                    }}
                    inputProps={{
                        'aria-label': 'Coverage',
                    }}
                >
                    {coverageYearsOptionsValues.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
            </Stack>
            <Divider orientation="vertical" />
            <Stack>
                <Typography variant="body2">Payment</Typography>
                <Select
                    disableUnderline
                    variant="standard"
                    value={
                        searchParams.get('paymentTerm') ??
                        paymentOptions[0].value
                    }
                    sx={{
                        backgroundColor: 'background.paper',
                        borderRadius: 24,
                    }}
                    onChange={(event) =>
                        handleApplyFilterOnChange({
                            event,
                            value: 'paymentTerm',
                        })
                    }
                    SelectDisplayProps={{
                        style: {
                            fontSize: 16,
                            fontWeight: 700,
                        },
                    }}
                    inputProps={{
                        'aria-label': 'Payment',
                    }}
                >
                    {paymentOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
            </Stack>
        </Stack>
    )
}
