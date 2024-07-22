import {
    Box,
    Button,
    Container,
    MenuItem,
    Select,
    Slider,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useMemo } from 'react'
import { ButtonContainer } from 'src/components'
import { useCountryContext } from 'src/providers'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy/context'
import { LabelWithValue } from 'src/utilities'
import { AdditionalFilters } from './additionalFilters'
import { FiltersHeader } from './filterHeader'

export function FilterOptions() {
    const {
        isDesktop,
        handleApplyFilterOnChange,
        handleApplyFilters,
        searchParams,
        setSearchparams,
        filters,
        setFilters,
        setShowFilters,
        lifeInsuranceOffers,
    } = useLifePolicyContext()
    const { formatCurrency } = useCountryContext()
    const theme = useTheme()

    const {
        minimumPremium,
        maximumPremium,
        minimumCoverage,
        maximumCoverage,
        insurerOptions,
    } = useMemo(() => {
        const ranges = lifeInsuranceOffers.reduce(
            (acc, { modalPremium, sumAssured, companyID, companyName }) => ({
                minimumPremium:
                    modalPremium < acc.minimumPremium
                        ? modalPremium
                        : acc.minimumPremium,
                maximumPremium:
                    modalPremium > acc.maximumPremium
                        ? modalPremium
                        : acc.maximumPremium,
                minimumCoverage:
                    sumAssured < acc.minimumCoverage
                        ? sumAssured
                        : acc.minimumCoverage,
                maximumCoverage:
                    sumAssured > acc.maximumCoverage
                        ? sumAssured
                        : acc.maximumCoverage,
                insurerOptions: acc.insurerOptions.some(
                    ({ value }) => value === companyID
                )
                    ? acc.insurerOptions
                    : [
                          ...acc.insurerOptions,
                          { label: companyName, value: companyID },
                      ],
            }),
            {
                minimumPremium: lifeInsuranceOffers[0]?.modalPremium ?? 0,
                maximumPremium: lifeInsuranceOffers[0]?.modalPremium ?? 0,
                minimumCoverage: lifeInsuranceOffers[0]?.sumAssured ?? 0,
                maximumCoverage: lifeInsuranceOffers[0]?.sumAssured ?? 0,
                insurerOptions: [] as LabelWithValue<string>[],
            }
        )
        return ranges
    }, [lifeInsuranceOffers])

    const handleDeleteParams = () => {
        setSearchparams('')
        setFilters({
            insurer: '',
            coverage: [minimumCoverage, maximumCoverage],
            premiumRange: [minimumPremium, maximumPremium],
            lifeCover: 0,
            coverageYears: '',
            paymentTerm: '',
            returnPremium: '',
        })
        setShowFilters(false)
    }

    return (
        <Stack gap={3} minHeight="100dvh">
            {!isDesktop && <FiltersHeader />}
            <Container
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                }}
            >
                <Stack gap={2}>
                    {isDesktop && <AdditionalFilters />}

                    <Stack>
                        <Typography
                            variant="overline"
                            textTransform="inherit"
                            lineHeight="24px"
                            mb={1}
                        >
                            Insurer
                        </Typography>
                        <Select
                            value={filters.insurer}
                            sx={{
                                backgroundColor: 'background.paper',
                                borderRadius: 24,
                            }}
                            onChange={(event) => {
                                if (isDesktop) {
                                    handleApplyFilterOnChange({
                                        event,
                                        value: 'insurer',
                                    })
                                } else {
                                    setFilters({
                                        ...filters,
                                        insurer: event.target.value as string,
                                    })
                                }
                            }}
                        >
                            {[
                                { value: 'Any', label: 'Any' },
                                ...insurerOptions,
                            ].map((option) => (
                                <MenuItem
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </MenuItem>
                            ))}
                        </Select>
                    </Stack>
                    <Stack>
                        <Typography
                            variant="overline"
                            textTransform="inherit"
                            lineHeight="24px"
                        >
                            Premium Range
                        </Typography>
                        <Box mx={2}>
                            <StyledSlider
                                valueLabelFormat={(value) =>
                                    formatCurrency(value, {
                                        notation: 'compact',
                                    })
                                }
                                min={minimumPremium}
                                max={maximumPremium}
                                size="medium"
                                valueLabelDisplay="on"
                                getAriaLabel={() => 'Premium range'}
                                value={filters.premiumRange}
                                onChange={(event, value) => {
                                    if (isDesktop) {
                                        setFilters({
                                            ...filters,
                                            premiumRange: value as number[],
                                        })
                                        handleApplyFilterOnChange({
                                            value: 'premium-range',
                                            range: value as number[],
                                        })
                                    } else {
                                        setFilters({
                                            ...filters,
                                            premiumRange: value as number[],
                                        })
                                    }
                                }}
                                getAriaValueText={(value) => `${value}`}
                                sx={{
                                    height: 10,
                                }}
                                componentsProps={{
                                    rail: {
                                        style: {
                                            border: `1px solid ${theme?.palette.common.white}`,
                                            background:
                                                theme.palette.background.paper,
                                        },
                                    },
                                    track: {
                                        style: {
                                            border: `1px solid ${theme?.palette.common.white}`,
                                        },
                                    },
                                    thumb: {
                                        style: {
                                            height: 24,
                                            width: 24,
                                            border: `1px solid ${theme?.palette.common.white}`,
                                        },
                                    },
                                }}
                            />
                        </Box>
                    </Stack>
                    <Stack>
                        <Typography
                            textTransform="inherit"
                            lineHeight="24px"
                            variant="overline"
                        >
                            Coverage
                        </Typography>
                        <Box mx={2}>
                            <StyledSlider
                                valueLabelFormat={(value) =>
                                    formatCurrency(value, {
                                        notation: 'compact',
                                    })
                                }
                                min={minimumCoverage}
                                max={maximumCoverage}
                                size="medium"
                                valueLabelDisplay="on"
                                getAriaLabel={() => 'Coverage'}
                                value={filters.coverage}
                                sx={{ height: 10 }}
                                componentsProps={{
                                    rail: {
                                        style: {
                                            border: `1px solid ${theme?.palette.common.white}`,
                                            background:
                                                theme.palette.background.paper,
                                        },
                                    },
                                    track: {
                                        style: {
                                            border: `1px solid ${theme?.palette.common.white}`,
                                        },
                                    },
                                    thumb: {
                                        style: {
                                            height: 24,
                                            width: 24,
                                            border: `1px solid ${theme?.palette.common.white}`,
                                        },
                                    },
                                }}
                                onChange={(event, value) => {
                                    if (isDesktop) {
                                        setFilters({
                                            ...filters,
                                            coverage: value as number[],
                                        })

                                        handleApplyFilterOnChange({
                                            value: 'coverage',
                                            range: value as number[],
                                        })
                                    } else {
                                        setFilters({
                                            ...filters,
                                            coverage: value as number[],
                                        })
                                    }
                                }}
                                getAriaValueText={(value) => `${value}`}
                            />
                        </Box>
                    </Stack>
                </Stack>
            </Container>
            {!isDesktop && (
                <ButtonContainer>
                    <Button
                        onClick={handleDeleteParams}
                        variant="outlined"
                        color="secondary"
                    >
                        Reset Filter
                    </Button>
                    <Button onClick={handleApplyFilters} variant="contained">
                        Check Plans
                    </Button>
                </ButtonContainer>
            )}
        </Stack>
    )
}

const StyledSlider = styled(Slider)(() => ({
    marginBottom: 12,
    '& .MuiSlider-valueLabel': {
        fontSize: 14,
        fontWeight: 700,
        background: 'unset',
        top: 60,
    },
}))
