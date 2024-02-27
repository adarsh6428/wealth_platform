import { Close, InfoOutlined, Search, Star } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Container,
    Dialog,
    Divider,
    MenuItem,
    Select,
    Stack,
    TextField,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
    ButtonContainer,
    DarkPaper,
    Header,
    LoadingAnimation,
} from 'src/components'
import { useViewPort } from 'src/hooks'
import { useMutualFundsContext } from 'src/providers/mutualFunds'
import { IFilterOptionsProps, IFundDetails } from 'src/utilities'
import { GoalsSchema } from '../goalsV2/goals.constants'
import { sortOptions } from './dummyData'
import { AppliedFilters, Filters, SortBy } from './filters'
import { useSuggestedFunds } from './hooks'

const FilterOptions = ({
    showFilters,
    setShowFilters,
    filterOptions,
    setFilterOptions,
    handleParamsOnApplyFilter,
}: IFilterOptionsProps) => {
    const { isMobile } = useViewPort()
    const [searchParam] = useSearchParams()
    const reset = () => {
        setFilterOptions({
            Category: searchParam.get('Category')?.split(',') || [],
            subCategory:
                searchParam
                    .get('subCategory')
                    ?.split(',')
                    .map((subCategory) => ({
                        label: subCategory,
                        value: subCategory,
                    })) || [],
            risk: searchParam.get('risk')
                ? searchParam.get('risk')?.split(',')
                : [],
            rating: Number(searchParam.get('rating'))
                ? searchParam
                      .get('rating')
                      ?.split(',')
                      .map((rating) => Number(rating))
                : [],
            AMC:
                searchParam
                    .get('AMC')
                    ?.split(',')
                    .map((amc) => ({
                        label: amc,
                        value: amc,
                    })) || [],
        })
    }

    return (
        <FilterOptionsStyled
            open={showFilters && isMobile}
            fullScreen
            PaperComponent={DarkPaper}
        >
            <Header
                disableBack
                options={{
                    icon: {
                        secondary: <Close />,
                    },
                    iconAction: {
                        secondary: () => {
                            setShowFilters(false)
                            reset()
                        },
                    },
                    text: {
                        title: 'Filters - Mutual Funds',
                    },
                }}
            />

            <Filters handleParamsOnApplyFilter={handleParamsOnApplyFilter} />
        </FilterOptionsStyled>
    )
}

const RenderFunds = ({ fund }: { fund: IFundDetails }) => {
    // const { index, style } = props
    const { customerId, goalId } = useParams()
    return (
        <Link
            to={`/${customerId}/mutual-funds${
                goalId ? `/${goalId}` : ''
            }/${fund?.mStarID}/details`}
            key={fund?.mStarID}
            style={{ textDecoration: 'none' }}
        >
            <Card className="fund-card">
                <Stack direction="row" justifyContent="space-between" gap={2}>
                    <Stack direction="row" gap={2}>
                        <Box
                            height="45px"
                            minWidth="45px"
                            borderRadius={2}
                            bgcolor="background.default"
                        />
                        <Typography
                            variant="overline"
                            textTransform="inherit"
                            lineHeight={2}
                            sx={{
                                wordBreak: 'break-word',
                            }}
                        >
                            {fund.fundName}
                        </Typography>
                    </Stack>
                    <Stack direction="column" gap={1}>
                        <Typography variant="h6" textAlign="end">
                            {' '}
                            {Number(fund.return1Yr).toFixed(1)}%
                        </Typography>
                        <Typography
                            textAlign="end"
                            variant="subtitle2"
                            fontSize={11}
                        >
                            1Y CAGR
                        </Typography>
                    </Stack>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body1" fontSize={11}>
                        Exp. Ratio&nbsp;
                        {Number(fund.netExpenseRatio).toFixed(2)}%
                    </Typography>
                    <Stack direction="row">
                        {Array.from(
                            {
                                length: Number(fund.ratingOverall),
                            },
                            (_, index) => (
                                <Star
                                    key={(fund?.mStarID ?? 0) + index}
                                    fontSize="small"
                                    sx={{
                                        color: 'common.yellow',
                                    }}
                                />
                            )
                        )}
                    </Stack>
                </Stack>
            </Card>
        </Link>
    )
}
export function SuggestedMutualFunds() {
    const theme = useTheme()
    const { isDesktop } = useViewPort()
    const { goalId } = useParams()
    const goalName =
        GoalsSchema[goalId as keyof typeof GoalsSchema]?.title ?? goalId
    const [searchParam, setSearchParam] = useSearchParams()
    const [showSortOptions, setShowSortOptions] = useState(false)
    const [showFilters, setShowFilters] = useState(false)
    const navigate = useNavigate()

    const { getRecommendedMutualFunds, filterOptions, setFilterOptions } =
        useMutualFundsContext()
    const [limit, setLimit] = useState(20)
    const { filteredFunds, applyMFFilters } = useSuggestedFunds(setLimit)
    const paginatedFunds = useMemo(
        () => filteredFunds.slice(0, limit),
        [filteredFunds, limit]
    )

    const handleParamsOnApplyFilter = () => {
        const params = new URLSearchParams(searchParam)
        params.set('Category', filterOptions.Category?.join(',') ?? '')
        params.set(
            'subCategory',

            filterOptions.subCategory
                ?.map((subCategory) => subCategory.value)
                .join(',') ?? ''
        )
        params.set('risk', filterOptions.risk?.join(',') ?? '')
        params.set('rating', filterOptions.rating?.join(',') ?? '')
        params.set(
            'AMC',
            filterOptions.AMC !== undefined
                ? filterOptions.AMC?.map((amc) => amc.value).join(',')
                : ''
        )
        params.delete('recommended')
        setSearchParam(params, { replace: true })
        setShowFilters(false)
    }

    function hasFiltersApplied() {
        return Object.entries(filterOptions).some(
            ([filterKey, filterValue]) => {
                const searchParamValue = searchParam.get(filterKey)
                if (filterValue.length > 0 && searchParamValue) {
                    const searchParamValues = searchParamValue.split(',')

                    return filterValue.some((value: string) =>
                        searchParamValues.includes(value)
                    )
                }
                return false
            }
        )
    }

    return (
        <SuggestedFundsStyled
            disableGutters
            sx={{
                width: isDesktop ? '70%' : '100%',
                height: isDesktop ? '90%' : '100%',
                maxWidth: '100%',
            }}
        >
            <Header
                options={{
                    icon: {
                        secondary: <InfoOutlined />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                    },

                    text: {
                        title: 'Suggested Mutual Funds',
                        subtitle: goalName ? `Goal: ${goalName}` : '',
                    },
                }}
            />
            {searchParam.size !== 0 && hasFiltersApplied() && !isDesktop && (
                <AppliedFilters />
            )}

            <Stack className="content-container">
                <Stack display={isDesktop ? 'flex' : 'none'} flex={0.5}>
                    <Typography variant="h4" fontWeight={800}>
                        Filters
                    </Typography>
                    <Filters
                        handleParamsOnApplyFilter={handleParamsOnApplyFilter}
                    />
                </Stack>
                <Stack flex={1} gap={2}>
                    <Stack className="search-container">
                        <Typography
                            variant="h6"
                            display={!isDesktop ? 'flex' : 'none'}
                        >
                            Search
                        </Typography>
                        <Stack
                            display="flex"
                            flexDirection="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >
                            <Typography
                                display={isDesktop ? 'flex' : 'none'}
                                flex={1}
                                variant="h4"
                                fontWeight={800}
                            >
                                All Mutual Funds
                            </Typography>
                            <Stack
                                flex={1}
                                display="flex"
                                flexDirection="row"
                                gap={2}
                            >
                                <TextField
                                    sx={{ flex: 1 }}
                                    placeholder="Search Mutual Funds"
                                    value={searchParam.get('search') ?? ''}
                                    onChange={(e) => {
                                        const params = new URLSearchParams(
                                            searchParam
                                        )
                                        params.set('search', e.target.value)
                                        setSearchParam(params, {
                                            replace: true,
                                        })
                                        if (limit !== 20) setLimit(20)
                                    }}
                                    InputProps={{
                                        endAdornment: (
                                            <Search fontSize="large" />
                                        ),
                                        style: {
                                            backgroundColor:
                                                theme.palette.common.black,
                                            border: '2px solid grey',
                                            borderRadius: 14,
                                        },
                                    }}
                                />

                                <Select
                                    sx={{
                                        display: isDesktop ? 'flex' : 'none',
                                        flex: 1,
                                        backgroundColor:
                                            theme.palette.background.paper,
                                        borderRadius: 4,
                                    }}
                                    // label="Sort By"
                                    value={searchParam.get('sortBy') ?? ''}
                                    onChange={(e) => {
                                        const np = new URLSearchParams(
                                            searchParam
                                        )
                                        np.set(
                                            'sortBy',
                                            e.target.value as string
                                        )
                                        setSearchParam(np)
                                        if (limit !== 20) setLimit(20)
                                    }}
                                >
                                    {sortOptions.map((option) => (
                                        <MenuItem
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </Stack>
                        </Stack>
                    </Stack>
                    <Stack className="funds-container">
                        <Typography
                            fontSize={11}
                            fontWeight={400}
                            textAlign="center"
                        >
                            Star ratings are provided by Morningstar.
                        </Typography>
                        {getRecommendedMutualFunds.isLoading ||
                        applyMFFilters.isLoading ? (
                            <LoadingAnimation />
                        ) : (
                            <>
                                {paginatedFunds.map((fund) => (
                                    <RenderFunds
                                        key={fund?.mStarID ?? ''}
                                        fund={fund}
                                    />
                                ))}
                                {paginatedFunds.length !==
                                    filteredFunds.length && (
                                    <Button
                                        sx={{ my: 1 }}
                                        size="large"
                                        variant="contained"
                                        onClick={() =>
                                            setLimit((prev) => prev + 20)
                                        }
                                    >
                                        Show more
                                    </Button>
                                )}
                            </>
                        )}
                    </Stack>
                </Stack>
            </Stack>
            {!isDesktop && (
                <ButtonContainer
                    sx={{
                        justifyContent: 'space-around',
                        padding: '5px 50px 5px 50px',
                    }}
                >
                    <Button
                        onClick={() => setShowFilters(true)}
                        variant="text"
                        color="secondary"
                    >
                        FILTER
                    </Button>
                    <Divider orientation="vertical" />
                    <Button
                        onClick={() => setShowSortOptions(true)}
                        variant="text"
                        color="secondary"
                    >
                        SORT
                    </Button>
                </ButtonContainer>
            )}
            <SortBy
                showSortOptions={showSortOptions}
                setShowSortOptions={setShowSortOptions}
            />
            <FilterOptions
                showFilters={showFilters}
                setShowFilters={setShowFilters}
                filterOptions={filterOptions}
                setFilterOptions={setFilterOptions}
                handleParamsOnApplyFilter={handleParamsOnApplyFilter}
            />
        </SuggestedFundsStyled>
    )
}
const SuggestedFundsStyled = styled(Container)(({ theme }) => ({
    '.content-container': {
        padding: theme.spacing(2),
        display: 'flex',
        flexDirection: 'row',
        gap: theme.spacing(2),
        width: '100%',
        minHeight: '100vh',
        '.search-container': {
            display: 'grid',
            gap: theme.spacing(0.5),
        },
        '.funds-container': {
            display: 'grid',
            gap: theme.spacing(1.5),
            // flex: 1,
            '.fund-card': {
                padding: '10px 14px 10px 14px',
                borderRadius: 12,
                display: 'grid',
                gap: theme.spacing(2.5),
                // justifyContent: 'space-between',
                // marginBottom: 8,
                // maxWidth:0,
            },
        },
    },
}))

const FilterOptionsStyled = styled(Dialog)(({ theme }) => ({
    '.filters-container': {
        display: 'grid',
        gap: theme.spacing(2),
    },
}))
