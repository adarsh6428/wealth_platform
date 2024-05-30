import {
    CategoryOutlined,
    Close,
    EditNote,
    OpenInFull,
    Search,
    Share,
} from '@mui/icons-material'
import {
    Box,
    Button,
    Card,
    Collapse,
    Container,
    Divider,
    Drawer,
    FormControlLabel,
    IconButton,
    OutlinedInput,
    Radio,
    RadioGroup,
    Stack,
    Typography,
    styled,
    useTheme,
} from '@mui/material'
import { InputWrapper } from 'src/components'
import { useViewPort } from 'src/hooks'
// import { useHealthApiRequest } from '../hooks'
import { useNavigate, useParams } from 'react-router-dom'
import { useCustomerContext } from 'src/providers'
import { useHealthApiRequest, useOffersList } from '../hooks'
import { HealthHeader } from './Common'
import { HealthFeaturePreferences } from './HealthFeaturePreferences'
import { HealthInsuranceFilters } from './HealthInsuranceFilters'
import { HealthOffersList } from './HealthOffersList'

export const HealthInsuranceOffers = () => {
    const theme = useTheme()
    const { isDesktop } = useViewPort()
    const navigate = useNavigate()
    const { insuranceType } = useParams()
    const { customerData } = useCustomerContext()

    const {
        sortCriteria,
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
        showFeaturePrefencesTab,
        isFeaturePreferenceDialogOpen,
        handleDialogFeaturePreferences,
        handleShowFeaturePreferencesTab,
    } = useOffersList()

    const { healthProductSuggestion, customProductSuggestion } =
        useHealthApiRequest()

    // TODO: Needs CORS error fix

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
            <Container sx={{ marginBottom: isDesktop ? '0' : '72px' }}>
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
                            <Box>
                                <OpenInFull
                                    onClick={() =>
                                        handleDialogFeaturePreferences(true)
                                    }
                                />
                            </Box>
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

                {/*
                // TODO: API loader
                */}
                {/* {customProductSuggestion.isLoading ? (
                    <Box className="loader">
                        <CircularProgress
                            sx={{
                                color: theme.palette.common.white,
                            }}
                        />
                    </Box>
                ) : ( */}
                <>
                    <Stack className="searchSectionOffers">
                        <Typography variant="body1" className="search-title">
                            {filteredAndSortedData.length} result found!
                        </Typography>
                        <IconButton
                            sx={{ padding: theme.spacing(1.25) }}
                            onClick={handleSearchIconClick}
                        >
                            <Search />
                        </IconButton>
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
                                    endAdornment={<Search color="secondary" />}
                                    placeholder="Search"
                                />
                            </InputWrapper>
                        </Stack>
                    </Collapse>

                    {filteredAndSortedData.length > 0 ? (
                        <HealthOffersList
                            filteredOfferList={filteredAndSortedData}
                        />
                    ) : (
                        <Typography className="not-search-found">
                            Found no result
                        </Typography>
                    )}
                </>
                {/* )} */}

                <Stack className="filter-buttons-container">
                    <Button
                        sx={{ color: 'common.white', flex: 1 }}
                        variant="text"
                        onClick={() => handleFilterDialog(true)}
                    >
                        Filters
                    </Button>
                    <Button
                        sx={{ color: 'common.white', flex: 1 }}
                        variant="text"
                        onClick={() => handleSortDialog()}
                    >
                        Sort
                    </Button>
                </Stack>

                <Drawer
                    open={isSortDialogOpen}
                    onClose={handleSortDialog}
                    anchor="bottom"
                    className="sort-drawer"
                    sx={{
                        '& .MuiDrawer-paper': {
                            borderRadius: '20px',
                            padding: theme.spacing(1.5),
                            margin: theme.spacing(2),
                        },
                    }}
                >
                    <HealthSortDialogStyles>
                        <Stack className="sort-title-container">
                            <Typography
                                variant="h4"
                                sx={{ flex: 1, fontWeight: '700' }}
                            >
                                Sort By
                            </Typography>
                            <IconButton onClick={handleSortDialog}>
                                <Close />
                            </IconButton>
                        </Stack>

                        <RadioGroup
                            name="sort-group"
                            value={sortCriteria}
                            onChange={handleSortCriteria}
                        >
                            <FormControlLabel
                                value="Sum Assured - High to Low"
                                control={<Radio color="secondary" />}
                                label="Sum Assured - High to Low"
                                sx={{
                                    '& .MuiButtonBase-root': {
                                        color: 'common.white',
                                    },
                                    marginRight: 0,
                                    padding: theme.spacing(1, 0),
                                }}
                            />

                            <Divider sx={{ backgroundColor: 'divider' }} />

                            <FormControlLabel
                                value="Premium - Low to High"
                                control={<Radio color="secondary" />}
                                label="Premium - Low to High"
                                sx={{
                                    '& .MuiButtonBase-root': {
                                        color: 'common.white',
                                    },
                                    marginRight: 0,
                                    padding: '8px 0',
                                }}
                            />
                        </RadioGroup>
                    </HealthSortDialogStyles>
                </Drawer>

                <HealthFeaturePreferences
                    isDialogOpen={isFeaturePreferenceDialogOpen}
                    onCloseDialog={() => handleDialogFeaturePreferences(false)}
                />

                <HealthInsuranceFilters
                    isDialogOpen={isFilterDialogOpen}
                    onCloseDialog={() => handleFilterDialog(false)}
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
        display: 'flex',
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
    '.feature-preference-tab': {
        padding: theme.spacing(2),
        marginTop: theme.spacing(2),
        gap: theme.spacing(2),
        borderRadius: theme.spacing(3.5),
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
            flex: 1,
        },
    },
    '.card-title-block': {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        gap: theme.spacing(2),
        '.card-title-block-heading': {
            fontSize: theme.spacing(2),
            lineHeight: 1.5,
            fontWeight: 700,
            flex: 1,
        },
    },
    '.card-features': {
        fontSize: theme.spacing(1.75),
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
    },
    '.card-buttons-container': {
        display: 'flex',
        gap: theme.spacing(1.5),
        marginTop: theme.spacing(3),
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

const HealthSortDialogStyles = styled(Box)(({ theme }) => ({
    '.sort-title-container': {
        flexDirection: 'row',
        gap: theme.spacing(2),
        justifyContent: 'space-between',
        alignItems: 'center',
    },
}))
