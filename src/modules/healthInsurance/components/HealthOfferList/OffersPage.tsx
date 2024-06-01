import {
    CategoryOutlined,
    EditNote,
    OpenInFull,
    Search,
    Share,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Collapse,
    Container,
    IconButton,
    OutlinedInput,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { InputWrapper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { IHealthApiSetObjectState, useCustomerContext } from 'src/providers'
import {
    HealthFeaturePreferences,
    OfferListFilters,
    OffersCard,
    SortHealthOfferList,
} from '.'
import { useHealthApiRequest, useOffersList } from '../../hooks'
import { HealthHeader } from '../Common'

export const HealthInsuranceOffers = () => {
    const theme = useTheme()
    const { isDesktop } = useViewPort()
    const navigate = useNavigate()
    const { insuranceType } = useParams()
    const { customerData } = useCustomerContext()

    const {
        insurerList,
        sortCriteria,
        apiHealthData,
        handleSortDialog,
        selectedFeatures,
        isSearchExpanded,
        isSortDialogOpen,
        handleSearchInput,
        handleFilterDialog,
        isFilterDialogOpen,
        handleSortCriteria,
        handleSearchIconClick,
        filteredAndSortedData,
        setSelectedProductData,
        showFeaturePrefencesTab,
        handleFeaturePreferenceChange,
        healthFeaturesPreferencesList,
        isFeaturePreferenceDialogOpen,
        handleDialogFeaturePreferences,
        // handleShowFeaturePreferencesTab,
    } = useOffersList()

    const { customProductSuggestion } = useHealthApiRequest()

    return (
        <HealthInsuranceOffersStyle>
            <HealthHeader
                secondary={<EditNote />}
                secondaryAction={() =>
                    navigate(
                        `/${customerData?.customerId}/health-insurance/${insuranceType}/coverage-steps`
                    )
                }
            />
            <Container sx={{ marginBottom: isDesktop ? 0 : 9 }}>
                {showFeaturePrefencesTab ? (
                    <Card className="feature-health-card">
                        <Stack className="card-content">
                            <CategoryOutlined fontSize="medium" />
                            <Stack className="card-typography">
                                <Typography variant="body1" fontWeight="bold">
                                    Feature Preferences
                                </Typography>
                                <Typography variant="body2" fontSize={11}>
                                    {selectedFeatures.length} Selected
                                </Typography>
                            </Stack>
                            <IconButton
                                onClick={() =>
                                    handleDialogFeaturePreferences(true)
                                }
                            >
                                <OpenInFull />
                            </IconButton>
                        </Stack>
                    </Card>
                ) : (
                    <Box className="button-grid">
                        <Button color="info" variant="contained">
                            You, Spouse, Children
                        </Button>
                        <Button
                            variant="contained"
                            sx={{
                                background: theme.palette.common.lightThemeBlue,
                                color: theme.palette.common.black,
                            }}
                        >
                            Father, Mother
                        </Button>
                    </Box>
                )}

                {customProductSuggestion.isLoading ||
                customProductSuggestion.isFetching ? (
                    <Box className="loader">
                        <CircularProgress
                            sx={{
                                color: theme.palette.common.white,
                            }}
                        />
                    </Box>
                ) : (
                    <>
                        <Stack className="searchSectionOffers">
                            <Typography
                                variant="body1"
                                className="search-title"
                            >
                                {filteredAndSortedData?.length ?? 0} result
                                found!
                            </Typography>
                            <IconButton
                                sx={{ padding: theme.spacing(1.25) }}
                                onClick={handleSearchIconClick}
                            >
                                <Search />
                            </IconButton>
                            {/* // TODO: What's the onclick for share btn? */}
                            <IconButton sx={{ padding: theme.spacing(1.25) }}>
                                <Share />
                            </IconButton>
                        </Stack>
                        <Collapse in={isSearchExpanded}>
                            <Stack>
                                <InputWrapper label="Search">
                                    <OutlinedInput
                                        type="text"
                                        sx={{
                                            backgroundColor:
                                                theme.palette.background.paper,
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

                        {(filteredAndSortedData?.length ?? 0) > 0 ? (
                            filteredAndSortedData?.map((cardData) => (
                                <OffersCard
                                    key={`${cardData.productName}${cardData.suggestionCode}`}
                                    data={cardData}
                                    setSelectedProductData={
                                        setSelectedProductData
                                    }
                                    healthFeaturesPreferencesList={
                                        healthFeaturesPreferencesList
                                    }
                                />
                            ))
                        ) : (
                            <Typography className="not-search-found">
                                Found no result
                            </Typography>
                        )}
                    </>
                )}

                <Stack className="filter-buttons-container">
                    <Button
                        sx={{ color: 'common.white', flex: 1 }}
                        variant="text"
                        onClick={() => handleFilterDialog(true)}
                    >
                        Filter
                    </Button>
                    <Button
                        sx={{ color: 'common.white', flex: 1 }}
                        variant="text"
                        onClick={handleSortDialog}
                    >
                        Sort
                    </Button>
                </Stack>

                <HealthFeaturePreferences
                    isDialogOpen={isFeaturePreferenceDialogOpen}
                    onCloseDialog={() => handleDialogFeaturePreferences(false)}
                    selectedFeatures={selectedFeatures}
                    handleFeaturePreferenceChange={
                        handleFeaturePreferenceChange
                    }
                    healthFeaturesPreferencesList={
                        healthFeaturesPreferencesList
                    }
                />

                <OfferListFilters
                    isDialogOpen={isFilterDialogOpen}
                    onCloseDialog={() => handleFilterDialog(false)}
                    insurerList={insurerList}
                    apiHealthData={apiHealthData as IHealthApiSetObjectState}
                />

                <SortHealthOfferList
                    isDrawerOpen={isSortDialogOpen}
                    handleSortDialog={handleSortDialog}
                    sortCriteria={sortCriteria}
                    handleSortCriteria={handleSortCriteria}
                />
            </Container>
        </HealthInsuranceOffersStyle>
    )
}

const HealthInsuranceOffersStyle = styled(Box)(({ theme }) => ({
    '.loader': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: theme.spacing(2),
    },
    '.searchSectionOffers': {
        marginTop: theme.spacing(3),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        '.search-title': {
            fontSize: theme.spacing(3),
            fontWeight: 700,
            lineHeight: 1.5,
            flex: 1,
        },
    },
    '.feature-health-card': {
        borderRadius: theme.spacing(2),
        padding: theme.spacing(2),
        marginTop: theme.spacing(2),
        '& .card-content': {
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing(1.5),
        },
        '& .card-typography': {
            flexDirection: 'column',
            justifyContent: 'space-between',
            flex: 1,
        },
    },
    '.not-search-found': {
        textAlign: 'center',
        margin: theme.spacing(4, 0),
    },
    '.filter-buttons-container': {
        gap: theme.spacing(1.5),
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.palette.common.black,
        padding: theme.spacing(1),
        justifyContent: 'center',
        marginTop: 0,
        alignItems: 'center',
        flexDirection: 'row',
        [theme.breakpoints.up('md')]: {
            position: 'relative',
            background: 'none',
            justifyContent: 'flex-end',
            marginTop: theme.spacing(2),
        },
    },
    '.button-grid': {
        display: 'flex',
        justifyContent: 'flex-start',
        marginTop: theme.spacing(2),
        width: '100%',
        gap: theme.spacing(2),
        overflowX: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
            display: 'none',
        },
        '&-ms-overflow-style:': {
            display: 'none',
        },
        '& button': {
            flex: 'none',
            padding: theme.spacing(1.25, 2.5),
            fontSize: theme.spacing(1.75),
            '&:hover': {
                background: theme.palette.background.default,
            },
        },
    },
}))
