import { Close } from '@mui/icons-material'
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined'
import EditNoteIcon from '@mui/icons-material/EditNote'
import OpenInFullIcon from '@mui/icons-material/OpenInFull'
import SearchIcon from '@mui/icons-material/Search'
import ShareIcon from '@mui/icons-material/Share'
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
    useTheme,
} from '@mui/material'
import { SetStateAction, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header, InputWrapper } from 'src/components'
import { useViewPort } from 'src/hooks'
import { HealthInsuranceSteps, useHealthContext } from 'src/providers/health'
import { HealthOffers } from '../health.constants'
import { HealthFeaturePreferences } from './HealthFeaturePreferences'
import { HealthInsuranceFilters } from './HealthInsuranceFilters'
import { HealthOffersList } from './HealthOffersList'

export const HealthInsuranceOffers = () => {
    const theme = useTheme()
    const navigate = useNavigate()
    const { isDesktop } = useViewPort()

    const [isSearchExpanded, setIsSearchExpanded] = useState<boolean>(false)
    const [searchValue, setSearchValue] = useState<string>('')
    const [isSortDialogOpen, setIsSortDialogOpen] = useState<boolean>(false)
    const [isFeaturePreferenceDialogOpen, setIsFeaturePreferenceDialogOpen] =
        useState<boolean>(false)
    const [isFilterDialogOpen, setIsFilterDialogOpen] = useState<boolean>(false)
    const { setActiveStep, selectedFeatures } = useHealthContext()
    const [showFeaturePrefencesTab, setShowFeaturePrefencesTab] = useState(true)

    const handleSearchIconClick = () => {
        setIsSearchExpanded(!isSearchExpanded)
    }

    const handleSearchInput = (event: {
        target: { value: SetStateAction<string> }
    }) => {
        setSearchValue(event.target.value)
    }

    const handleSortDialog = () => {
        setIsSortDialogOpen(!isSortDialogOpen)
    }

    const handleDialogFeaturePreferences = (setting: boolean) => {
        setIsFeaturePreferenceDialogOpen(setting)
    }

    const handleFilterDialog = (setting: boolean) => {
        setIsFilterDialogOpen(setting)
    }

    const filteredOfferList = HealthOffers.filter((offers) =>
        offers.name.toLowerCase().includes(searchValue.toLowerCase())
    )

    const handleShowFeaturePreferencesTab = () => {
        setShowFeaturePrefencesTab(!showFeaturePrefencesTab)
    }

    useEffect(() => setActiveStep(HealthInsuranceSteps.offersList))

    return (
        <>
            <Header
                options={{
                    icon: {
                        secondary: <EditNoteIcon />,
                    },
                    iconAction: {
                        primary: () => navigate(-1),
                        secondary: () => handleShowFeaturePreferencesTab(),
                    },
                    text: {
                        title: 'Indemnity Health Coverage',
                        subtitle: '7 members',
                    },
                }}
            />
            <Container sx={{ marginBottom: isDesktop ? '0' : '72px' }}>
                {showFeaturePrefencesTab ? (
                    <Card
                        sx={{
                            p: 2,
                            mt: 2,
                            gap: 2,
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            borderRadius: 3.5,
                        }}
                    >
                        <Box>
                            <CategoryOutlinedIcon
                                sx={{
                                    width: 24,
                                    height: 24,
                                    objectFit: 'cover',
                                    objectPosition: 'center',
                                }}
                            />
                        </Box>

                        <Stack
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                flex: 1,
                            }}
                        >
                            <Typography
                                variant="body1"
                                fontWeight="bold"
                                fontSize={16}
                            >
                                Feature Preferences
                            </Typography>
                            <Typography variant="body2" fontSize={11}>
                                {selectedFeatures.length} Selected
                            </Typography>
                        </Stack>

                        <Box>
                            <OpenInFullIcon
                                onClick={() =>
                                    handleDialogFeaturePreferences(true)
                                }
                            />
                        </Box>
                    </Card>
                ) : (
                    <Box
                        className="button-grid"
                        sx={{
                            display: 'flex',
                            justifyContent: 'flex-start',
                            marginTop: '16px',
                            width: '100%',
                            gap: '16px',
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
                                padding: '10px 20px',
                                fontSize: '14px',
                                '&:hover': {
                                    background:
                                        theme.palette.background.default,
                                },
                            },
                        }}
                    >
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

                <Stack
                    sx={{
                        marginTop: 3,
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    <Typography
                        variant="body1"
                        sx={{
                            fontSize: '24',
                            fontWeight: 700,
                            lineHeight: 1.5,
                            flex: 1,
                        }}
                    >
                        {filteredOfferList.length} offers found!
                    </Typography>

                    <IconButton
                        type="button"
                        sx={{ p: '10px' }}
                        onClick={handleSearchIconClick}
                    >
                        <SearchIcon />
                    </IconButton>
                    <IconButton type="button" sx={{ p: '10px' }}>
                        <ShareIcon />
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
                                endAdornment={<SearchIcon color="secondary" />}
                                placeholder="Search"
                            />
                        </InputWrapper>
                    </Stack>
                </Collapse>

                <HealthOffersList filteredOfferList={filteredOfferList} />

                {/* Filter Buttons */}
                <Stack
                    sx={{
                        gap: 1.5,
                        position: isDesktop ? 'relative' : 'fixed',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        backgroundColor: isDesktop
                            ? ''
                            : theme.palette.common.black,
                        padding: 1,
                        justifyContent: isDesktop ? 'flex-end' : 'center',
                        marginTop: isDesktop ? 2 : 0,
                        alignItems: 'center',
                        flexDirection: 'row',
                    }}
                >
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
                        onClick={handleSortDialog}
                    >
                        Sort
                    </Button>
                </Stack>

                <Drawer
                    open={isSortDialogOpen}
                    onClose={handleSortDialog}
                    anchor="bottom"
                    PaperProps={{
                        style: {
                            borderRadius: '20px',
                            padding: '12px',
                            margin: '16px',
                        },
                    }}
                >
                    <Stack
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 2,
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <Typography
                            variant="h4"
                            sx={{ flex: 1, fontWeight: '700' }}
                        >
                            Sort By
                        </Typography>
                        <IconButton onClick={handleSortDialog} type="button">
                            <Close />
                        </IconButton>
                    </Stack>

                    <RadioGroup name="sort-group">
                        <FormControlLabel
                            value="Sum Assured - High to Low"
                            control={<Radio color="secondary" />}
                            sx={{
                                '& .MuiButtonBase-root': {
                                    color: 'common.white',
                                },
                                marginRight: 0,
                                padding: '8px 0',
                            }}
                            label="Sum Assured - High to Low"
                        />

                        <Divider />

                        <FormControlLabel
                            value="Premium - Low to High"
                            control={<Radio color="secondary" />}
                            sx={{
                                '& .MuiButtonBase-root': {
                                    color: 'common.white',
                                },
                            }}
                            label="Premium - Low to High"
                        />
                    </RadioGroup>
                </Drawer>

                {isFeaturePreferenceDialogOpen && (
                    <HealthFeaturePreferences
                        onCloseDialog={() =>
                            handleDialogFeaturePreferences(false)
                        }
                    />
                )}

                {isFilterDialogOpen && (
                    <HealthInsuranceFilters
                        onCloseDialog={() => handleFilterDialog(false)}
                    />
                )}
            </Container>
        </>
    )
}
