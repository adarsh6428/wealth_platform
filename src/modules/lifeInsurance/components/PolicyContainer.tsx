import { ArrowBack, EditNote, Search, Share } from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Collapse,
    Container,
    Divider,
    IconButton,
    MenuItem,
    OutlinedInput,
    Radio,
    Select,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ButtonContainer, Header, InputWrapper } from 'src/components'
import { useCustomerContext } from 'src/providers'
import { useLifePolicyContext } from 'src/providers/lifeInsurancePolicy/context'
import { getDifferenceInYearsFromNow } from 'src/utilities'
import { OffersRecommendationSchema, sortOptions } from '..'
import { InsurancePlanCard } from './InsurancePlanCard'
import { AdditionalFiltersMobile } from './filters/AdditionalFiltersMobile'
import { FilterOptions } from './filters/filters'
import { SortOptionsDialog } from './filters/sortBy'

export const LifeOffersHeader = () => {
    const navigate = useNavigate()
    const { customerId } = useParams()
    const [searchParams] = useSearchParams()
    const { customerData } = useCustomerContext()
    const headerSubTitle = `${customerData?.fullName} - ${getDifferenceInYearsFromNow(customerData?.dob ?? '')}${customerData?.gender.toUpperCase()} - ${customerData?.smokingStatus ? 'Smoker' : 'Non Smoker'} - 20L`
    return (
        <Header
            options={{
                text: {
                    title: 'Life Insurance',
                    subtitle: headerSubTitle,
                },
                icon: {
                    primary: <ArrowBack />,
                    secondary: <EditNote />,
                },
                iconAction: {
                    primary: () => navigate(-1),
                    secondary: () =>
                        navigate(
                            `/${customerId}/life-insurance?${searchParams}`
                        ),
                },
            }}
        />
    )
}

export const ProductContainer = () => {
    const {
        isDesktop,
        searchParams,
        setSearchparams,
        setOpenSortDialog,
        filteredLifeOffers,
        setShowFilters,
        postLifeInsuranceOffers,
        productRecommendationId,
        updateProductSuggestionsLog,
        handleSearchInput,
    } = useLifePolicyContext()

    const theme = useTheme()
    const { customerData } = useCustomerContext()
    const [isSearchExpanded, setIsSearchExpanded] = useState<boolean>(false)

    const getFriendlyValueOfFilter = (key: string) => {
        const value = searchParams.get(key)
        if (!value) return ''
        const schema = OffersRecommendationSchema.find(
            (item) => item.key === key
        )
        if (!schema) return value
        const option = schema.options.find(
            (item) => item.value.toString() === value
        )
        return option?.label ?? value
    }

    const UserInfo = () => (
        <Card
            sx={{
                padding: 2,
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 3,
                borderRadius: 4,
            }}
        >
            <Stack>
                <Typography variant="body2">Smoking status</Typography>
                <Typography variant="h6">
                    {customerData?.smokingStatus ? 'Smoker' : 'Non Smoker'}
                </Typography>
            </Stack>
            <Stack>
                <Typography variant="body2">
                    Educational Qualification
                    <Typography variant="h6">
                        {getFriendlyValueOfFilter('educational-qualification')}
                    </Typography>
                </Typography>
            </Stack>
            <Stack>
                <Typography variant="body2">Income Stability</Typography>
                <Typography variant="h6">
                    {getFriendlyValueOfFilter('financial-stability')}
                </Typography>
            </Stack>
            <Stack>
                <Typography variant="body2">Annual Income</Typography>
                <Typography variant="h6">
                    {getFriendlyValueOfFilter('annual-income')}
                </Typography>
            </Stack>
        </Card>
    )

    const HeaderIcons = () => (
        <HeaderIconsStyled>
            <Typography variant="h4" fontWeight={800}>
                {filteredLifeOffers.length} offers found!
            </Typography>
            <Box className="icon-container">
                <IconButton
                    onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                    aria-label="Search"
                >
                    <Search />
                </IconButton>

                {isDesktop && (
                    <Box>
                        <Select
                            renderValue={(selected) => selected}
                            sx={{
                                width: 160,
                                border: 0,
                            }}
                            onChange={(e) => {
                                const updatedParams = new URLSearchParams(
                                    searchParams.toString()
                                )
                                updatedParams.set(
                                    'sortBy',
                                    e.target.value as string
                                )
                                setSearchparams(updatedParams.toString())
                            }}
                            value={searchParams.get('sortBy')}
                        >
                            {sortOptions.map((option) => (
                                <MenuItem
                                    key={option.value}
                                    value={option.value}
                                >
                                    <Radio
                                        checked={
                                            searchParams.get('sortBy') ===
                                            option.value
                                        }
                                    />
                                    {option.label}
                                </MenuItem>
                            ))}
                        </Select>
                    </Box>
                )}
                <IconButton>
                    <Share aria-label="Share" />
                </IconButton>
            </Box>
        </HeaderIconsStyled>
    )
    return (
        <Stack minHeight="100dvh">
            <LifeOffersHeader />
            {!isDesktop && <AdditionalFiltersMobile />}
            <Container sx={{ display: 'flex', pt: 2, pb: 3.5 }}>
                {isDesktop && <FilterOptions />}
                <Stack sx={{ flex: 1 }}>
                    {isDesktop && <UserInfo />}
                    {postLifeInsuranceOffers?.isFetching ? (
                        <CircularProgress sx={{ alignSelf: 'center', my: 2 }} />
                    ) : (
                        <Stack>
                            <HeaderIcons />
                            <Collapse in={isSearchExpanded}>
                                <Stack sx={{ mb: 3 }}>
                                    <InputWrapper label="Search">
                                        <OutlinedInput
                                            type="text"
                                            sx={{
                                                backgroundColor:
                                                    theme.palette.background
                                                        .paper,
                                                borderRadius: 1.5,
                                            }}
                                            onChange={handleSearchInput}
                                            endAdornment={
                                                <Search color="secondary" />
                                            }
                                            placeholder="Search"
                                        />
                                    </InputWrapper>
                                </Stack>
                            </Collapse>
                        </Stack>
                    )}
                    <Stack gap={2}>
                        {filteredLifeOffers.map((policy) => (
                            <InsurancePlanCard
                                key={policy.productId}
                                product={policy}
                                productRecommendationId={
                                    productRecommendationId
                                }
                                updateProductSuggestionsLog={
                                    updateProductSuggestionsLog
                                }
                            />
                        ))}
                    </Stack>
                </Stack>
                <SortOptionsDialog />
            </Container>
            {!isDesktop && (
                <ButtonContainer>
                    <Button
                        sx={{
                            flex: { xs: 1, md: 'none' },
                            color: 'common.white',
                        }}
                        variant="text"
                        onClick={() => setOpenSortDialog(true)}
                    >
                        SORT
                    </Button>
                    <Divider orientation="vertical" flexItem />
                    <Button
                        sx={{
                            flex: { xs: 1, md: 'none' },
                            color: 'common.white',
                        }}
                        variant="text"
                        onClick={() => setShowFilters(true)}
                    >
                        FILTER
                    </Button>
                </ButtonContainer>
            )}
        </Stack>
    )
}

const HeaderIconsStyled = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    '.icon-container': {
        display: 'flex',
        gap: theme.spacing(2),
        alignItems: 'center',
    },
}))
